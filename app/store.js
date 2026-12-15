"use client";
import { useState, useEffect } from "react";
import {
  CarFront,
  Mail,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  ArrowRight,
  ShoppingBag,
  CalendarDays,
  X,
  Phone,
  Plus,
  Minus,
  ChevronRight,
  ReceiptText,
} from "lucide-react";
import { items, calculate, today, address } from "./data";
import Directory, { ServiceShowcase, url, offline, photo } from "./directory";
import { pages } from "./help";
import BrandSlider from "./brand-slider";
import CategoryShowcase from "./shop/category-showcase";
import Invoice from "./invoice";
const money = (x) => "₹" + x.toLocaleString("en-IN");
function Catalog({ service, add, car, cart }) {
  const all = items.filter((x) => x.service === service);
  const [cat, set] = useState("All"),
    [sort, order] = useState(0);
  return (
    <section id={service ? "services" : "shop"}>
      <small>{service ? "01  /  WORKSHOP" : "02  /  SHOP"}</small>
      <h2>{service ? "Car care services" : "Car care essentials"}</h2>
      {service && car && <p>Selected vehicle · {car}</p>}
      <div className="filters">
        {["All", ...new Set(all.map((x) => x.category))].map((x) => (
          <button
            className={cat === x ? "active" : ""}
            key={x}
            onClick={() => set(x)}
          >
            {x}
          </button>
        ))}
        <select
          aria-label="Sort by price"
          onChange={(e) => order(+e.target.value)}
        >
          <option value="0">Featured</option>
          <option value="1">Price ↑</option>
          <option value="-1">Price ↓</option>
        </select>
      </div>
      <div className="grid">
        {all
          .filter((x) => cat === "All" || x.category === cat)
          .sort((a, b) => sort * (a.price - b.price))
          .map((x) => (
            <article key={x.id}>
              <img
                className={service ? "" : "product"}
                src={photo(x)}
                alt={x.name}
              />
              <div>
                <small>{x.category}</small>
                <h3>{x.name}</h3>
                <p>{x.description}</p>
                <div className="row">
                  <strong>{money(x.price)}</strong>
                  <button onClick={() => add(x)}>
                    {cart[x.id] ? "In cart" : service ? "Book" : "Add"}{" "}
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
export default function Store({ initial = "", children, showWorkshopProducts = false }) {
  const [route, R] = useState(initial);
  const home = offline ? "" : "/";
  useEffect(() => {
    if (!offline) return;
    function sync() {
      const h = location.hash.slice(1);
      R(h.startsWith("services") ? h : "");
      requestAnimationFrame(() => {
        if (["shop", "how", "about"].includes(h))
          document.getElementById(h)?.scrollIntoView();
        else window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const [delivery, D] = useState(false),
    [message, M] = useState("");
  const [cart, C] = useState({}),
    [panel, P] = useState(""),
    [car, V] = useState(""),
    [phone, F] = useState(""),
    [bill, B] = useState(null),
    [history, H] = useState([]),
    [error, E] = useState(""),
    [busy, W] = useState(false),
    [token, T] = useState("");
  useEffect(() => {
    try {
      V(sessionStorage.vehicle || "");
      F(sessionStorage.mobile || "");
      C(JSON.parse(localStorage.cart || "{}"));
      H(JSON.parse(sessionStorage.requests || "[]"));
    } catch {}
  }, []);
  function save(c) {
    C(c);
    try {
      localStorage.cart = JSON.stringify(c);
    } catch {}
  }
  function change(id, n) {
    const c = { ...cart };
    if (n) c[id] = n;
    else delete c[id];
    save(c);
  }
  const list = items.filter((x) => cart[x.id]),
    total = list.reduce((n, x) => n + x.price * cart[x.id], 0),
    service = list.some((x) => x.service);
  function add(x) {
    D(false);
    if (!cart[x.id]) change(x.id, 1);
    P("Cart");
  }
  async function submit(e) {
    e.preventDefault();
    W(true);
    E("");
    const d = { ...Object.fromEntries(new FormData(e.target)), cart, token };
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      const b = await res.json();
      if (!res.ok) {
        E(b.error);
        return;
      }
      M("");
      const h = [b, ...history];
      H(h);
      try {
        sessionStorage.requests = JSON.stringify(h);
      } catch {}
      B(b);
      save({});
      P("Booking details");
    } catch {
      E("Unable to save. Retry with the same details.");
    } finally {
      W(false);
    }
  }
  const [visit, date] = useState(""),
    [taken, slots] = useState([]);
  useEffect(() => {
    if (!visit) return;
    let active = true;
    slots(["10 AM", "1 PM", "4 PM"]);
    fetch("/api/orders?date=" + visit)
      .then((r) => r.json())
      .then((a) => {
        if (active) slots(a);
      })
      .catch(() => {
        if (active) E("Unable to load times. Reopen checkout.");
      });
    return () => {
      active = false;
    };
  }, [visit]);
  async function lookup(lookup, phone) {
    W(true);
    M("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lookup, phone }),
      });
      const b = await res.json();
      if (!res.ok) throw Error(b.error);
      B(b);
      P("Booking details");
    } catch (e) {
      M(e.message);
    } finally {
      W(false);
    }
  }
  return (
    <>
      <header>
        <nav>
          <a href={offline ? "#" : "/"}>
            <img src="/brand.png" width="110" alt="Car Sky Auto Services" />
          </a>
          <div className="links">
            <a href={url()}>Services</a>
            <a href="/shop">Shop products</a>
            <a href={home + "#how"}>How it works</a>
            <a href="/about-us">About Us</a>
            <a href="/contact-us">Contact Us</a>
          </div>
          <button className="plain" onClick={() => P("My bookings")}>
            <CalendarDays size={18} /> My bookings
          </button>
          <button onClick={() => P("Cart")}>
            <ShoppingBag size={18} /> Cart (
            {Object.values(cart).reduce((a, b) => a + b, 0)})
          </button>
          <details className="navDrawer">
            <summary aria-label="Menu">☰</summary>
            <div>
              <a href="/services">Services</a>
              <a href="/shop">Shop products</a>
              <a href="/#how">How it works</a>
              {Object.entries(pages).map(([k, v]) => (
                <a key={k} href={"/" + k}>
                  {v}
                </a>
              ))}
            </div>
          </details>
        </nav>
      </header>
      {children ||
        (route ? (
          <Directory key={route} {...{ route, add, cart, car, V }} />
        ) : (
          <>
            <main>
              <div className="hero">
                <div className="intro">
                  <small>
                    <MapPin size={16} /> SECTOR 121 · NOIDA
                  </small>
                  <h1>
                    Car care with a<br />
                    <em>finer finish.</em>
                  </h1>
                  <p>
                    Book a wash, refresh your interiors or protect your paint at
                    our Noida studio.
                  </p>
                  <div className="actions">
                    <a href={url()}>
                      Explore services <ArrowRight />
                    </a>
                    <a href="/shop">
                      Shop products <ChevronRight />
                    </a>
                  </div>
                </div>
                <form
                  className="quick"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.target);
                    V(
                      [d.get("make"), d.get("model"), d.get("fuel")].join(
                        " · ",
                      ),
                    );
                    F(d.get("mobile"));
                    try {
                      sessionStorage.mobile = d.get("mobile");
                      sessionStorage.vehicle = [
                        d.get("make"),
                        d.get("model"),
                        d.get("fuel"),
                      ].join(" · ");
                    } catch {}
                    location.href = url();
                  }}
                >
                  <h3>
                    <CarFront /> Quick booking
                  </h3>
                  <div className="fields">
                    <label>
                      Make
                      <input
                        name="make"
                        required
                        placeholder="e.g. Hyundai"
                        maxLength="40"
                        list="makes"
                      />
                    </label>
                    <datalist id="makes">
                      {[
                        "Hyundai",
                        "Maruti Suzuki",
                        "Honda",
                        "Toyota",
                        "Mahindra",
                        "Kia",
                        "Tata",
                        "BMW",
                      ].map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </datalist>
                    <label>
                      Model
                      <input
                        required
                        name="model"
                        maxLength="40"
                        placeholder="e.g. Creta"
                      />
                    </label>
                    <label>
                      Fuel type
                      <select name="fuel">
                        {["Petrol", "Diesel", "Electric", "CNG", "Hybrid"].map(
                          (m) => (
                            <option key={m}>{m}</option>
                          ),
                        )}
                      </select>
                    </label>
                    <label>
                      City
                      <input readOnly value="Noida" />
                    </label>
                  </div>
                  <label>
                    Mobile number (+91)
                    <input
                      name="mobile"
                      required
                      pattern="[6-9][0-9]{9}"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                    />
                  </label>
                  <button>
                    View service packages <ArrowRight />
                  </button>
                </form>
              </div>
            </main>
            <div className="notice">
              Indicative prices · Final quote by phone · Noida pickup & home
              delivery
            </div>
            <ServiceShowcase />
            <CategoryShowcase />
            <section id="how">
              <small>03 / YOUR VISIT</small>
              <h2>How it works</h2>
              <div className="grid">
                {[
                  "Choose services or products",
                  "Request a slot for your car",
                  "Pick up or request delivery",
                ].map((x, i) => (
                  <article key={i}>
                    <div>
                      <small>0{i + 1}</small>
                      <h3>{x}</h3>
                      <p>
                        {
                          [
                            "Mix workshop packages and supplies in one cart.",
                            "Add vehicle details at checkout. Please confirm your time by phone before visiting.",
                            "Choose workshop pickup or Noida home delivery for products. Open My bookings to track your request.",
                          ][i]
                        }
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <BrandSlider />
          </>
        ))}
      {showWorkshopProducts && <Catalog {...{ add, cart }} service={false} />}
      <footer id="about" className="siteFoot">
        <div className="footGrid">
          <div className="footIntro">
            <a
              className="footMark"
              href="/"
              aria-label="Car Sky Auto Services home"
            >
              <img src="/brand.png" alt="Car Sky Auto Services" width="152" />
              <img src="/brand.png" alt="" width="152" />
            </a>
            <p>
              Car servicing, repairs and detailing at our Sector 121 workshop.
              Shop car care products for pickup or delivery in Noida.
            </p>
            <a className="footBook" href={url()}>
              Book a service <ArrowRight size={17} />
            </a>
          </div>
          <div>
            <h3>Workshop services</h3>
            {[
              ["periodic-services", "Periodic service"],
              ["ac-service", "AC service"],
              ["car-detailing-spa", "Detailing & spa"],
              ["denting-painting", "Denting & painting"],
              ["brakes-wheels", "Brakes & wheels"],
            ].map(([path, title]) => (
              <a key={path} href={url(path)}>
                {title}
              </a>
            ))}
            <a className="footAccent" href={url()}>
              All services <ArrowRight size={15} />
            </a>
          </div>
          <div>
            <h3>Customer care</h3>
            <a href="/about-us">About Us</a>
            <a href="/contact-us">Contact Us</a>
            <a href="/faqs">FAQs</a>
            <a href="/shop">Shop products</a>
            <a href="/#how">How it works</a>
            <button
              onClick={() => {
                M("");
                P("My bookings");
              }}
            >
              My bookings
            </button>
            <button onClick={() => P("Cart")}>View cart</button>
            <a href={url("periodic-services")}>Compare plans</a>
          </div>
          <div>
            <h3>Visit our workshop</h3>
            <a
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(address)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={18} />
              <span>{address}</span>
            </a>
            <a href="tel:+918178057704">
              <Phone size={17} />
              +91 81780 57704
            </a>
            <a href="mailto:carskyaga@gmail.com">
              <Mail size={17} />
              carskyaga@gmail.com
            </a>
            <a
              className="footAccent"
              href={
                "https://www.google.com/maps/dir/?api=1&destination=" +
                encodeURIComponent(address)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="policyLinks">
          {Object.entries(pages)
            .slice(3)
            .map(([k, v]) => (
              <a key={k} href={"/" + k}>
                {v}
              </a>
            ))}
        </div>
        <div className="footBase">
          <span>
            © {new Date().getFullYear()} AGA Car Sky Pvt Ltd. All rights
            reserved.
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </footer>

      {panel && (
        <div className="overlay" onClick={() => !busy && P("")}>
          <aside
            className={panel === "Booking details" ? "wide" : ""}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row tools">
              <h3>{panel}</h3>
              <button disabled={busy} aria-label="Close" onClick={() => P("")}>
                <X />
              </button>
            </div>
            {panel === "My bookings" && (
              <>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.target);
                    lookup(d.get("ref"), d.get("phone"));
                  }}
                >
                  <label>
                    Booking reference
                    <input required name="ref" placeholder="CS-…" />
                  </label>
                  <label>
                    Mobile number
                    <input
                      required
                      name="phone"
                      pattern="[6-9][0-9]{9}"
                      inputMode="numeric"
                    />
                  </label>
                  <button disabled={busy}>Check status</button>
                </form>
                <p>{message}</p>
                <h3>Recent requests in this tab</h3>
                {history.map((b) => (
                  <button
                    key={b.no}
                    disabled={busy}
                    onClick={() => lookup(b.no, b.phone)}
                  >
                    {b.date} · {b.no.slice(0, 11)}…
                  </button>
                ))}
              </>
            )}
            {panel === "Booking details" && (
              <>
                <div className="tools">
                  <small>{bill.status}</small>
                  <h3 style={{ overflowWrap: "anywhere" }}>{bill.no}</h3>
                  <p>
                    Keep this reference and your mobile number for My bookings.{" "}
                    {bill.status === "Pending"
                      ? "Your request is saved. Wait for the workshop to confirm the time and price."
                      : ""}{" "}
                    {bill.method === "online"
                      ? "Online payment requested. No money has been collected here."
                      : ""}
                  </p>
                  <button
                    disabled={busy}
                    onClick={() => lookup(bill.no, bill.phone)}
                  >
                    Refresh status
                  </button>
                  <p>{message}</p>
                  <button onClick={() => window.print()}>
                    Print / Save PDF
                  </button>
                </div>
                <div className="scroll">
                  <Invoice b={bill} />
                </div>
              </>
            )}
            {panel === "Cart" && (
              <>
                {!list.length && <p>Your cart is empty.</p>}
                {list.map((x) => (
                  <div className="line" key={x.id}>
                    <img width="64" src={photo(x)} alt="" />
                    <div>
                      {x.name}
                      <br />
                      {money(x.price * cart[x.id])}
                    </div>
                    <button
                      aria-label="Remove one"
                      onClick={() => change(x.id, cart[x.id] - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    {cart[x.id]}
                    {!x.service && (
                      <button
                        disabled={cart[x.id] >= 20}
                        aria-label="Add one"
                        onClick={() => change(x.id, cart[x.id] + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    )}
                  </div>
                ))}
                {list.length > 0 && (
                  <button
                    onClick={() => {
                      date("");
                      slots([]);
                      T(crypto.randomUUID());
                      E("");
                      P("Checkout");
                    }}
                  >
                    Checkout · {money(total)} <ArrowRight />
                  </button>
                )}
                <button className="plain" onClick={() => P("")}>
                  Continue browsing
                </button>
              </>
            )}
            {panel === "Checkout" && (
              <form onSubmit={submit}>
                <p>Noida workshop · Estimate {money(total)}</p>
                <label>
                  Full name
                  <input required name="name" maxLength="70" />
                </label>
                <label>
                  Mobile (+91)
                  <input
                    name="phone"
                    defaultValue={phone}
                    pattern="[6-9][0-9]{9}"
                    required
                    inputMode="numeric"
                  />
                </label>
                {service && (
                  <>
                    <label>
                      Car make, model and fuel
                      <input
                        name="car"
                        maxLength="120"
                        required
                        defaultValue={car}
                      />
                    </label>
                    <label>
                      Preferred date
                      <input
                        type="date"
                        name="visit"
                        onChange={(e) => date(e.target.value)}
                        min={new Date(Date.parse(today()) + 86400000)
                          .toISOString()
                          .slice(0, 10)}
                        required
                      />
                    </label>
                    <label>
                      Preferred time
                      <select name="slot" required key={visit + taken.join()}>
                        <option value="">
                          {!visit
                            ? "Choose a date"
                            : taken.length === 3
                              ? "No openings · select another date"
                              : "Select a time (IST)"}
                        </option>
                        {visit &&
                          ["10 AM", "1 PM", "4 PM"]
                            .filter((t) => !taken.includes(t))
                            .map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </label>
                  </>
                )}
                <label>
                  Payment
                  <select name="method">
                    <option value="offline">
                      Pay at workshop / on delivery
                    </option>
                    <option value="online">
                      Request online payment after confirmation
                    </option>
                  </select>
                </label>
                {list.some((x) => !x.service) && (
                  <>
                    <label>
                      Products
                      <select
                        name="delivery"
                        value={delivery ? "home" : "pickup"}
                        onChange={(e) => D(e.target.value === "home")}
                      >
                        <option value="pickup">Noida workshop pickup</option>
                        <option value="home">Home delivery · Noida</option>
                      </select>
                    </label>
                    {delivery && (
                      <>
                        <label>
                          House, street and sector
                          <input required name="destination" maxLength="130" />
                        </label>
                        <label>
                          Noida PIN
                          <input
                            required
                            name="pin"
                            pattern="2013[0-9]{2}"
                            title="Noida PIN starting with 2013"
                          />
                        </label>
                      </>
                    )}
                  </>
                )}
                <p>
                  {error ||
                    "Car Sky will use these details to contact you about this request. Final price and availability require workshop confirmation. No charge now."}
                </p>
                <div className="checkoutLinks">
                  Review our{" "}
                  <a
                    href="/terms-and-conditions"
                    target="_blank"
                    rel="noopener"
                  >
                    Terms
                  </a>
                  ,{" "}
                  <a href="/privacy-policy" target="_blank" rel="noopener">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="/refund-policy" target="_blank" rel="noopener">
                    Refund Policy
                  </a>
                  .
                </div>
                <button disabled={busy}>
                  {busy ? "Saving…" : "Submit booking request"}
                </button>
              </form>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
