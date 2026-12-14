import { address } from "./data";
const m = (n) =>
  (n / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
function words(n) {
  if (n < 20)
    return "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen".split(
      " ",
    )[n];
  for (const [k, v] of [
    [100000, "Lakh"],
    [1000, "Thousand"],
    [100, "Hundred"],
    [10, ""],
  ])
    if (n >= k)
      return (
        (k === 10
          ? "x x Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety".split(
              " ",
            )[Math.floor(n / 10)]
          : words(Math.floor(n / k)) + " " + v) +
        (n % k ? " " + words(n % k) : "")
      );
}
export default function Invoice({ b }) {
  return (
    <div className="paper">
      <table>
        <tbody>
          <tr>
            <th colSpan="2">
              Booking estimate · {b.status} · Not a tax invoice
            </th>
          </tr>
          <tr>
            <td>
              <img
                width="106"
                style={{ float: "left", marginRight: 9 }}
                src="/brand.png"
                alt="Car Sky Auto Services"
              />
              <strong>AGA CAR SKY PVT LTD</strong>
              <br />
              {address}
              <br />
              8178057704 · carskyaga@gmail.com
              <br />
              GSTIN 09AAWCA9319H1Z0 · 09-Uttar Pradesh
            </td>
            <td>
              Reference <b>{b.no}</b>
              <br />
              Date {b.date.split("-").reverse().join("/")}
              <br />
              Place of Supply · 09-Uttar Pradesh
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              Customer <b>{b.name}</b> · {b.phone}{" "}
              {b.destination
                ? " · Deliver to " + b.destination
                : " · Workshop, Noida"}{" "}
              {b.car && " / " + b.car + " / Visit " + b.visit + " " + b.slot}
            </td>
          </tr>
        </tbody>
      </table>
      <table>
        <thead>
          <tr>
            {[
              "#",
              "Item name",
              "HSN / SAC",
              "Qty",
              "Unit",
              "Price / Unit (₹)",
              "Amount (₹)",
            ].map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.lines.map((l, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{l.name}</td>
              <td>{l.code}</td>
              <td>{l.q}</td>
              <td>{l.service ? "Job" : "Nos"}</td>
              <td>{m(l.base / l.q)}</td>
              <td>{m(l.gross)}</td>
            </tr>
          ))}
          <tr>
            <td colSpan="6">Total</td>
            <th>₹ {m(b.gross)}</th>
          </tr>
        </tbody>
      </table>
      <table>
        <thead>
          <tr>
            <th>HSN / SAC</th>
            <th>Taxable ₹</th>
            <th>CGST</th>
            <th>SGST</th>
            <th>Total tax ₹</th>
          </tr>
        </thead>
        <tbody>
          {b.lines.map((l, i) => (
            <tr key={i}>
              <td>{l.code}</td>
              <td>{m(l.base)}</td>
              <td>
                {l.rate / 2}% · {m(l.c)}
              </td>
              <td>
                {l.rate / 2}% · {m(l.c)}
              </td>
              <td>{m(l.c + l.s)}</td>
            </tr>
          ))}
          <tr>
            <th>TOTAL</th>
            {[b.base, b.c, b.c, b.c + b.s].map((x, i) => (
              <th key={i}>{m(x)}</th>
            ))}
          </tr>
          <tr>
            <td colSpan="3">
              {b.s !== b.c && (
                <div>Rounding included in total tax +₹ {m(b.s - b.c)}</div>
              )}
              Estimated amount in words
              <br />
              <b>{words(b.gross / 100)} Rupees Only</b>
            </td>
            <td colSpan="2">
              Total <b>₹ {m(b.gross)}</b>
              <br />
              Final bill at workshop
              <br />
              {b.paid
                ? "Online · Paid"
                : b.method === "online"
                  ? "Online · Pending"
                  : b.destination
                    ? "COD requested"
                    : "Workshop payment"}
            </td>
          </tr>
          <tr>
            <td colSpan="5">
              <b>Terms &amp; Conditions</b>
              <br />
              Thanks for doing business with us! Appointment requests are
              subject to confirmation.
            </td>
          </tr>
          <tr>
            <td colSpan="3">
              <b>Bank Details</b>
              <br />
              {b.bank || "Available at the workshop"}
            </td>
            <td colSpan="2">
              For AGA CAR SKY PVT LTD
              <br />
              <br />
              <br />
              Authorized Signatory
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
