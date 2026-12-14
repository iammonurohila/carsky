import { calculate, today } from "../../data";
import { transact, admin } from "./db";
const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const fail = (error, status = 400) => reply({ error }, status);
const view = (r) => ({
  ...JSON.parse(r.body),
  no: "CS-" + r.ref,
  status: r.status,
  created: r.created,
});
function valid(req) {
  return (
    req.headers.get("content-type")?.startsWith("application/json") &&
    (!req.headers.get("origin") ||
      new URL(req.headers.get("origin")).host ===
        (req.headers.get("host") || new URL(req.url).host))
  );
}
export async function POST(req) {
  if (!valid(req)) return fail("Invalid request");
  const input = await req.json().catch(() => null);
  if (!input) return fail("Check your details");

  if (input.lookup) {
    const ref = String(input.lookup).trim().toLowerCase().replace(/^cs-/, "");
    return transact((rows) => {
      const r = rows.find(
        (x) => x.ref === ref && x.phone === String(input.phone),
      );
      return {
        response: r
          ? reply(view(r))
          : fail("Check your booking reference and mobile number.", 404),
      };
    });
  }
  let data, token;
  try {
    if (!req.headers.get("content-type")?.includes("application/json"))
      throw Error();
    const b = input,
      bill = calculate(b.cart);
    token = b.token;
    if (typeof token !== "string" || !/^[-a-f0-9]{36}$/.test(token))
      throw Error();
    const field = (k) => {
      if (typeof b[k] !== "string" || !b[k].trim() || b[k].length > 150)
        throw Error();
      return b[k].trim();
    };
    data = {
      ...bill,
      name: field("name"),
      phone: field("phone"),
      date: today(),
    };
    if (!/^[6-9]\d{9}$/.test(data.phone)) throw Error();
    data.method = b.method === "online" ? "online" : "offline";
    if (b.delivery === "home" && bill.lines.some((x) => !x.service)) {
      data.destination = field("destination");
      if (!/^2013[0-9]{2}$/.test(field("pin"))) throw Error();
      data.destination += ", Noida, UP " + b.pin;
    }
    if (bill.lines.some((x) => x.service)) {
      data.car = field("car");
      data.visit = field("visit");
      data.slot = field("slot");
      if (
        !/^\d{4}-\d\d-\d\d$/.test(data.visit) ||
        data.visit <= today() ||
        new Date(data.visit).toISOString().slice(0, 10) !== data.visit ||
        !["10 AM", "1 PM", "4 PM"].includes(data.slot)
      )
        throw Error();
    }
  } catch {
    return Response.json(
      { error: "Check your details and select a future appointment date." },
      { status: 400 },
    );
  }
  const body = JSON.stringify(data);
  const slot = data.visit ? data.visit + " " + data.slot : null;

  return transact((rows) => {
    const old = rows.find((x) => x.ref === token);
    if (old)
      return {
        response:
          old.body === body
            ? reply(view(old))
            : fail("Reopen checkout for a new request.", 409),
      };
    if (slot && rows.some((x) => x.slot === slot && held(x)))
      return {
        response: fail("This time is taken. Choose another slot.", 409),
      };
    if (
      rows.filter(
        (x) =>
          x.phone === data.phone &&
          Date.parse(x.created) > Date.now() - 3600000,
      ).length >= 6
    )
      return { response: fail("Too many requests. Call the workshop.", 429) };
    const row = {
      id: (rows[0]?.id || 0) + 1,
      ref: token,
      phone: data.phone,
      body,
      slot,
      status: "Pending",
      created: new Date().toISOString(),
    };
    rows.unshift(row);
    return { write: true, response: reply(view(row), 201) };
  });
}
const held = (x) => ["Confirmed", "Completed"].includes(x.status);
export async function GET(req) {
  const params = new URL(req.url).searchParams,
    date = params.get("date");
  if (date && /^\d{4}-\d\d-\d\d$/.test(date))
    return transact((rows) => ({
      response: reply(
        rows
          .filter((x) => held(x) && x.slot?.startsWith(date + " "))
          .map((x) => x.slot.slice(11)),
      ),
    }));
  if (!admin(req)) return fail("Workshop sign-in required", 403);
  return transact((rows) => ({
    response: reply(
      rows
        .filter((x) => x.id < (Number(params.get("before")) || Infinity))
        .slice(0, 100)
        .map((x) => ({ ...view(x), id: x.id })),
    ),
  }));
}
export async function PATCH(req) {
  if (!admin(req) || !valid(req)) return fail("Unauthorized", 403);
  const { id, status } = await req.json();
  const from = {
    Confirmed: ["Pending"],
    Completed: ["Confirmed"],
    Cancelled: ["Pending", "Confirmed"],
  };
  return transact((rows) => {
    const r = rows.find((x) => x.id === id);
    if (!r || !Object.hasOwn(from, status) || !from[status].includes(r.status))
      return { response: fail("Refresh and check current status.", 409) };
    if (
      status === "Confirmed" &&
      r.slot &&
      rows.some((x) => x.slot === r.slot && held(x))
    )
      return { response: fail("Another booking holds this slot.", 409) };
    r.status = status;
    return { response: reply(view(r)), write: true };
  });
}
