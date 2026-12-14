import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { timingSafeEqual } from "node:crypto";
export function admin(req) {
  const key = process.env.ADMIN_TOKEN;
  if (!key) return false;
  const a = Buffer.from(req.headers.get("authorization") || ""),
    b = Buffer.from("Bearer " + key);
  return a.length === b.length && timingSafeEqual(a, b);
}
const path =
  "workshop/" +
  (process.env.VERCEL_ENV === "production" ? "production" : "development") +
  "/bookings-v1.json";
let local = [];
export async function transact(fn) {
  if (!process.env.VERCEL && process.env.ORDER_DB === ":memory:")
    return fn(local).response;
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    return Response.json(
      { error: "Booking storage is unavailable. Please call the workshop." },
      { status: 503 },
    );
  for (let attempt = 0; attempt < 4; attempt++) {
    const current = await get(path, { access: "private", useCache: false });
    const rows = current ? await new Response(current.stream).json() : [];
    const { response, write } = fn(rows);
    if (!write) return response;
    try {
      await put(path, JSON.stringify(rows), {
        access: "private",
        addRandomSuffix: false,
        contentType: "application/json",
        allowOverwrite: !!current,
        ...(current ? { ifMatch: current.blob.etag } : {}),
      });
      return response;
    } catch (e) {
      if (!(e instanceof BlobPreconditionFailedError) && current) throw e;
    }
  }
  return Response.json(
    { error: "Booking changed. Please retry." },
    { status: 409 },
  );
}
