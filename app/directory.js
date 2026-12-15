import { useState } from "react";
import { groups, packages } from "./services";
import { ArrowRight, Check, Clock, MapPin, Phone, Search } from "lucide-react";
export const offline = process.env.NEXT_PUBLIC_PREVIEW === "yes";
export const url = (g = "", p = "") =>
  (offline ? "#" : "/") + "services" + (g ? "/" + g : "") + (p ? "/" + p : "");
export const photo = (x) =>
  x.imgPath ? "/" + x.imgPath : "/" + x.img + ".webp";
const price = (x) =>
  x.price ? "₹" + x.price.toLocaleString("en-IN") : "Enquiry";
function Tiles({ rows }) {
  return (
    <div className="grid tiles">
      {rows.map((g) => (
        <a key={g.slug} href={url(g.slug)}>
          <img src={photo(g)} alt={g.name} loading="lazy" />
          <div>
            <small>
              {g.plans.length} {g.plans.length === 1 ? "package" : "packages"}{" "}
              <ArrowRight size={17} />
            </small>
            <h3>{g.name}</h3>
            <p>{g.summary}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
export function ServiceShowcase() {
  return (
    <section
      id="services"
      className="homeServices"
      aria-labelledby="home-services-title"
    >
      <div className="categoryShowcaseHeader">
        <h2 id="home-services-title">Explore Car Services</h2>
        <a href={url()}>
          View all services <ArrowRight aria-hidden="true" size={18} />
        </a>
      </div>
      <p className="homeServicesIntro">
        Browse {groups.length} service categories and {packages.length} packages for
        your car at our Noida workshop.
      </p>
      <div className="homeServiceGrid">
        {groups.map((group) => (
          <article className="homeServiceCard" key={group.slug}>
            <a className="homeServiceImage" href={url(group.slug)} aria-label={group.name}>
              <img src={photo(group)} alt="" loading="lazy" decoding="async" />
            </a>
            <div className="homeServiceBody">
              <h3>
                <a href={url(group.slug)}>
                  {group.name} <ArrowRight aria-hidden="true" size={17} />
                </a>
              </h3>
              <p>{group.summary}</p>
              <details className="homeServicePackages">
                <summary>
                  {group.plans.length === 1 ? "View package" : "View " + group.plans.length + " packages"}
                </summary>
                <ul>
                  {group.plans.map((plan) => (
                    <li key={plan.id}>
                      <a href={url(group.slug, plan.slug)}>{plan.name}</a>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Compare() {
  const plans = groups[0].plans.slice(0, 3);
  return (
    <details className="compare" open>
      <summary>Compare three service plans</summary>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Coverage</th>
              {plans.map((p) => (
                <th key={p.id}>
                  <a href={url(p.group, p.slug)}>
                    {p.name.split(" ")[0]} ↗<br />
                    {price(p)}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Time", ...plans[2].scope].map((k) => (
              <tr key={k}>
                <td>{k}</td>
                {plans.map((p) => (
                  <td key={p.id}>
                    {k === "Time" ? p.time : p.scope.includes(k) ? "✓" : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
export default function Directory({ route, add, cart, car, V }) {
  const [, group, slug] = route.split("/");
  const g = groups.find((x) => x.slug === group),
    p = g?.plans.find((x) => x.slug === slug),
    x = p || g;
  const [query, Q] = useState("");
  const q = query.trim().toLowerCase();
  const results = q
    ? packages.filter((y) =>
        [y.name, y.description, y.category, ...y.scope]
          .join(" ")
          .toLowerCase()
          .includes(q.replace(/pads/g, "pad")),
      )
    : g?.plans;
  return (
    <section className="directory">
      <div className="crumb">
        <a href={offline ? "#" : "/"}>Home</a> /{" "}
        <a href={url()}>All services</a>
        {g && (
          <>
            {" "}
            / <a href={url(group)}>{g.name}</a>
          </>
        )}
        {p && " / " + p.name}
      </div>
      <div className="searchbar">
        <label>
          <Search size={19} />
          <input
            type="search"
            placeholder="Search services, e.g. brake pads"
            aria-label="Search services"
            value={query}
            onChange={(e) => Q(e.target.value)}
          />
        </label>
        <input
          aria-label="Selected car"
          placeholder="Car make, model & fuel"
          value={car}
          maxLength={110}
          onChange={(e) => {
            V(e.target.value);
            try {
              sessionStorage.vehicle = e.target.value;
            } catch {}
          }}
        />
      </div>
      <div className="layout">
        <div className="side">
          <small>Service categories</small>
          {groups.map((y) => (
            <a
              key={y.slug}
              className={y === g ? "current" : ""}
              href={url(y.slug)}
            >
              {y.name}
              <span>{y.plans.length}</span>
            </a>
          ))}
        </div>
        <div className="body">
          {!q && (
            <>
              <div className="banner">
                <div>
                  <small>
                    <MapPin size={15} /> Sector 121 · Noida
                  </small>
                  <h1>{x?.name || "Workshop services"}</h1>
                  <p>
                    {p?.description ||
                      g?.summary ||
                      "Explore " +
                        groups.length +
                        " categories, compare packages and request a workshop visit."}
                  </p>
                  {p && (
                    <div className="timing">
                      <Clock size={18} />
                      {p.time} estimated
                    </div>
                  )}
                </div>
                <img
                  src={photo(x || groups[0])}
                  className={p?.diagram ? "panelMap" : "packagePhoto"}
                  alt={
                    p?.diagram
                      ? p.name + " highlighted in orange"
                      : x?.name || "Car servicing"
                  }
                />
              </div>
              {p?.diagram && (
                <p>
                  Orange marks the selected panel. Left and right are shown from
                  the driver’s perspective, facing forward.
                </p>
              )}
              {[128, 129, 130].includes(p?.id) && (
                <p>
                  Illustrative fitting photo. Confirm the tyre model, tread and
                  size with the workshop.
                </p>
              )}
              <p className="demo">
                Estimates include GST. Confirm vehicle compatibility, parts and
                slot before visiting.
              </p>
              {!g && <Tiles rows={groups} />}
              {g === groups[0] && !p && <Compare />}
              {p && (
                <>
                  <div className="purchase">
                    <div>
                      <small>{p.price ? "Estimate" : "Paperwork review"}</small>
                      <strong>{price(p)}</strong>
                    </div>
                    {p.price ? (
                      <button onClick={() => add(p)}>
                        {cart[p.id] ? "View cart" : "Book service"}{" "}
                        <ArrowRight size={18} />
                      </button>
                    ) : (
                      <a href="tel:+918178057704">Call for details ↗</a>
                    )}
                  </div>
                  <div className="coverage">
                    <div>
                      <h3>What’s included</h3>
                      {p.scope.map((k) => (
                        <p key={k}>
                          <Check size={17} />
                          {k}
                        </p>
                      ))}
                    </div>
                    <div>
                      <h3>Not included</h3>
                      <p>{p.extra}.</p>
                      <h3>Before your visit</h3>
                      <p>
                        Share the model year, fuel type and any previous work.
                        Confirm the parts estimate and collection time with the
                        workshop.
                      </p>
                    </div>
                  </div>
                </>
              )}
              {g && (
                <div className="faq">
                  <details open>
                    <summary>{g.question}</summary>
                    <p>{g.answer}</p>
                  </details>
                  <details>
                    <summary>What warranty applies?</summary>
                    <p>
                      Coverage depends on the selected parts and labour. Ask for
                      written terms against the final estimate before
                      authorising the job.
                    </p>
                  </details>
                  <details>
                    <summary>Is vehicle pickup available?</summary>
                    <p>
                      Plan for a workshop visit in Sector 121, Noida. Call
                      8178057704 to check pickup availability and charges. Home
                      delivery at checkout applies to products.
                    </p>
                  </details>
                </div>
              )}
            </>
          )}
          {results && (
            <>
              <h3>
                {q
                  ? results.length + " search results"
                  : p
                    ? "Other services to explore"
                    : "Choose a package"}
              </h3>
              {!results.length && (
                <p>Try a shorter name such as “brake” or “wash”.</p>
              )}
              {(p && !q && results.length === 1
                ? packages.filter((y) => [101, 105, 1].includes(y.id))
                : results
              )
                .filter((y) => q || y !== p)
                .map((y) => (
                  <a className="option" key={y.id} href={url(y.group, y.slug)}>
                    <img
                      src={photo(y)}
                      alt={y.name}
                      className={y.diagram ? "panelMap" : ""}
                      loading="lazy"
                    />
                    <div>
                      <small>{y.time}</small>
                      <h3>{y.name}</h3>
                      <p>{y.description}</p>
                      <b>{price(y)} · View details →</b>
                    </div>
                  </a>
                ))}
            </>
          )}
          {p && g === groups[0] && <Compare />}
          <a className="more" href="tel:+918178057704">
            <Phone size={17} /> Call the workshop · 8178057704
          </a>
        </div>
      </div>
    </section>
  );
}
