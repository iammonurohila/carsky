"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, Mail } from "lucide-react";
import nav from "./data/nav.json";
import d0 from "./data/0.json";
import d1 from "./data/1.json";
import d2 from "./data/2.json";
import d3 from "./data/3.json";
import d4 from "./data/4.json";
import d5 from "./data/5.json";
import d6 from "./data/6.json";
import d7 from "./data/7.json";
import d8 from "./data/8.json";
import d9 from "./data/9.json";
import ppf from "./data/ppf.json";

const ppfCategory = "car-paint-protection-film-ppf-car-coating";
const ppfTypes = {
  film: "Paint protection film",
  coating: "PPF & vinyl coatings",
  tools: "Installation tools & supplies",
  samples: "Film samples",
};

const products = [
  ...d0,
  ...d1,
  ...d2,
  ...d3,
  ...d4,
  ...d5,
  ...d6,
  ...d7,
  ...d8,
  ...d9,
];
const brandNames = new Map(nav.brands.map(([key, name]) => [key, name]));
const pageSize = 24;

function Product({ row }) {
  const [handle, name, img, , brands, variants] = row;
  const [variant, setVariant] = useState(variants[0] || "");
  const variantDetails = ppf[handle]?.variants[variant || "Default Title"];
  const productImage = variantDetails?.image || img;
  const sku = variantDetails?.sku;
  const brand = brands
    .map((key) => brandNames.get(key))
    .filter(Boolean)
    .join(" / ");
  const subject = encodeURIComponent("Product quote request: " + name);
  const body = encodeURIComponent(
    "Hi Car Sky, please confirm your price, availability and pickup or delivery options for:\n\n" +
      name +
      (variant ? "\nVariant: " + variant : "") +
      (sku ? "\nSKU: " + sku : "") +
      "\n\nQuantity: ",
  );
  return (
    <article className="shopCard">
      <div className="shopPhoto">
        {productImage ? (
          <img
            key={productImage}
            src={productImage}
            loading="lazy"
            decoding="async"
            alt={name}
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        ) : (
          <span>Image unavailable</span>
        )}
      </div>
      <div className="shopCardBody">
        {brand && <small>{brand}</small>}
        <h3>{name}</h3>
        {variants.length > 1 && (
          <label>
            Variant
            <select
              value={variant}
              onChange={(event) => setVariant(event.target.value)}
            >
              {variants.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        )}
        {variants.length === 1 && <p>{variant}</p>}
        {sku && <span className="shopReference">SKU {sku}</span>}
        <a
          className="shopQuote"
          href={
            "mailto:carskyaga@gmail.com?subject=" + subject + "&body=" + body
          }
        >
          <Mail size={15} /> Request quote
        </a>
        <a
          className="shopReference"
          href={"https://carcosmic.com/products/" + handle}
          target="_blank"
          rel="noopener noreferrer"
        >
          Product specifications ↗
        </a>
      </div>
    </article>
  );
}

export default function Shop({ category, title }) {
  const [group, sub] = category;
  const isPpf = sub === ppfCategory;
  const groupData = nav.groups.find(([key]) => key === group);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("");
  const [ppfType, setPpfType] = useState("");
  const [page, setPage] = useState(0);
  const rail = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("brand");
    if (brandNames.has(selected)) setBrand(selected);
  }, []);

  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered = products.filter(([handle, name, , keys, brands, variants]) => {
    const ppfProduct = ppf[handle];
    if (isPpf && (!ppfProduct || (ppfType && ppfProduct.type !== ppfType))) return false;
    if (
      sub
        ? !keys.includes(sub)
        : groupData && !groupData[2].some((id) => keys.includes(id))
    )
      return false;
    if (brand && !brands.includes(brand)) return false;
    const searchText = [
      name,
      ...brands.map((key) => brandNames.get(key)),
      ...variants,
      ...Object.values(ppfProduct?.variants || {}).map(({ sku }) => sku),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => searchText.includes(word));
  });
  if (sort)
    filtered.sort((a, b) =>
      sort === "az" ? a[1].localeCompare(b[1]) : b[1].localeCompare(a[1]),
    );
  if (isPpf && !sort) {
    const order = Object.keys(ppf);
    filtered.sort(([a], [b]) => order.indexOf(a) - order.indexOf(b));
  }
  const pages = Math.ceil(filtered.length / pageSize);

  function chooseBrand(key) {
    setBrand(key === brand ? "" : key);
    setPage(0);
  }

  function goTo(next) {
    setPage(next);
    list.current.scrollIntoView({ block: "start" });
  }

  return (
    <main className="shopPage">
      <div className="shopHero">
        <div>
          <a href="/">Home</a> <span> / </span> <a href="/shop">Shop</a>
          {group && <span> / {title}</span>}
          <h1>{title}</h1>
          <p>
            Browse detailing supplies and workshop equipment. Ask Car Sky to
            confirm price and availability.
          </p>
        </div>
      </div>
      <section className="shopShell">
        {!group && (
          <div className="shopGroups">
            {nav.groups.map(([key, name]) => (
              <a href={"/shop/" + key} key={key}>
                {name} <ChevronRight size={18} />
              </a>
            ))}
          </div>
        )}
        <div className="shopBrands">
          <div className="row">
            <h2>Shop by brand</h2>
            <div className="shopArrows">
              <button
                type="button"
                aria-label="Previous brands"
                onClick={() =>
                  rail.current.scrollBy({ left: -340, behavior: "smooth" })
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next brands"
                onClick={() =>
                  rail.current.scrollBy({ left: 340, behavior: "smooth" })
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="shopRail" ref={rail}>
            {nav.brands.map(([key, name, logo]) => (
              <button
                key={key}
                type="button"
                title={name}
                aria-pressed={brand === key}
                onClick={() => chooseBrand(key)}
              >
                <img
                  src={logo}
                  alt={name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="shopLayout" ref={list}>
          <details className="shopCategories" open>
            <summary>Categories</summary>
            <a href="/shop" aria-current={!group ? "page" : undefined}>
              All products
            </a>
            {nav.groups.map(([key, name, children]) => (
              <div key={key}>
                <a
                  className="shopParent"
                  href={"/shop/" + key}
                  aria-current={group === key && !sub ? "page" : undefined}
                >
                  {name}
                </a>
                {children.map((id) => (
                  <a
                    className="shopChild"
                    key={id}
                    href={"/shop/" + key + "/" + id}
                    aria-current={
                      group === key && sub === id ? "page" : undefined
                    }
                  >
                    {nav.labels[id]}
                  </a>
                ))}
              </div>
            ))}
          </details>
          <div className="shopResults">
            <div className="shopControls">
              <label>
                <Search size={18} />
                <input
                  aria-label="Search products"
                  type="search"
                  placeholder="Search products or brands"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(0);
                  }}
                />
              </label>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(0);
                }}
              >
                <option value="">Featured</option>
                <option value="az">Name A–Z</option>
                <option value="za">Name Z–A</option>
              </select>
            </div>
            {isPpf && (
              <div className="shopControls">
                <select
                  aria-label="PPF product type"
                  value={ppfType}
                  onChange={(event) => {
                    setPpfType(event.target.value);
                    setPage(0);
                  }}
                >
                  <option value="">All PPF product types</option>
                  {Object.entries(ppfTypes).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            )}
            <div className="shopCount">
              <p aria-live="polite">
                {filtered.length} products
                {brand ? " · " + brandNames.get(brand) : ""}
              </p>
              {brand && (
                <button className="plain" onClick={() => chooseBrand(brand)}>
                  Clear brand
                </button>
              )}
            </div>
            {!filtered.length && (
              <p>
                Try clearing the brand or searching for a different product.{" "}
                <a href="/shop">Browse all products</a>.
              </p>
            )}
            <div className="shopGrid">
              {filtered
                .slice(page * pageSize, (page + 1) * pageSize)
                .map((row) => (
                  <Product key={row[0]} row={row} />
                ))}
            </div>
            {pages > 1 && (
              <div className="shopPagination">
                <button disabled={page === 0} onClick={() => goTo(page - 1)}>
                  Previous
                </button>
                <span>
                  Page {page + 1} of {pages}
                </span>
                <button
                  disabled={page + 1 === pages}
                  onClick={() => goTo(page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
