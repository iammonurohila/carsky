"use client";
import { useState, useEffect } from "react";
export default function Admin() {
  const [rows, set] = useState([]),
    [key, K] = useState(""),
    [error, E] = useState(""),
    [busy, W] = useState(false),
    [q, Q] = useState(""),
    [status, S] = useState("All");
  async function load(id, status, before) {
    W(true);
    E("");
    try {
      const headers = {
        "Content-Type": "application/json",
        ...(key ? { Authorization: "Bearer " + key } : {}),
      };
      if (id) {
        const r = await fetch("/api/orders", {
          method: "PATCH",
          headers,
          body: JSON.stringify({ id, status }),
        });
        if (!r.ok) throw Error((await r.json()).error);
      }
      const r = await fetch(
        "/api/orders" + (before ? "?before=" + before : ""),
        { headers, cache: "no-store" },
      );
      if (!r.ok) {
        set([]);
        throw Error("Workshop access required.");
      }
      const list = await r.json();
      set(before ? [...rows, ...list] : list);
    } catch (e) {
      E(e.message);
    } finally {
      W(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  return (
    <section>
      <a href="/">← Car Sky Auto Services</a>
      <h2>Workshop bookings</h2>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <input
          type="password"
          placeholder="Workshop access key"
          value={key}
          onChange={(e) => K(e.target.value)}
        />
        <button disabled={busy}>Refresh</button>
      </form>
      <p role="alert">{error}</p>
      <div className="fields">
        <input
          type="search"
          placeholder="Name, phone or reference"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select value={status} onChange={(e) => S(e.target.value)}>
          {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </div>
      <p>
        Call to agree on pricing and timing before confirming. Status changes
        appear in My bookings. No SMS is sent.
      </p>
      {!busy && !error && !rows.length && "No requests received yet."}
      {rows
        .filter(
          (b) =>
            (status === "All" || status === b.status) &&
            [b.name, b.phone, b.no, b.visit]
              .join(" ")
              .toLowerCase()
              .includes(q.toLowerCase()),
        )
        .map((b) => (
          <article key={b.id} style={{ marginBottom: 14 }}>
            <div>
              <small>
                {b.status} · {b.date}
              </small>
              <h3>
                {b.name} · <a href={"tel:+91" + b.phone}>{b.phone}</a>
              </h3>
              <div style={{ overflowWrap: "anywhere" }}>{b.no}</div>
              <p>
                {b.car && [b.car, b.visit, b.slot, "IST"].join(" · ")}{" "}
                {b.destination || "Noida workshop"}
                <br />
                {b.lines.map((x) => x.q + " × " + x.name).join(", ")}
                <br />
                Estimate ₹{b.gross / 100} ·{" "}
                {b.method === "online"
                  ? "Online payment requested"
                  : "Pay in person"}
              </p>
              <div className="actions">
                {(b.status === "Pending"
                  ? ["Confirmed", "Cancelled"]
                  : b.status === "Confirmed"
                    ? ["Completed", "Cancelled"]
                    : []
                ).map((x) => (
                  <button
                    key={x}
                    disabled={busy}
                    onClick={() =>
                      confirm(
                        "Mark booking for " + b.name + " as " + x + "?",
                      ) && load(b.id, x)
                    }
                  >
                    {
                      {
                        Confirmed: "Confirm",
                        Cancelled: "Cancel",
                        Completed: "Complete",
                      }[x]
                    }
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      {!!rows.length && rows.length % 100 === 0 && (
        <button onClick={() => load(null, null, rows.at(-1).id)}>
          Older requests
        </button>
      )}
    </section>
  );
}
