"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import catalogue from "./shop/data/nav.json";

export default function BrandSlider() {
  const rail = useRef(null);

  function move(direction) {
    const track = rail.current;
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    const last = track.scrollWidth - track.clientWidth;
    const atEnd = track.scrollLeft >= last - 1;
    const atStart = track.scrollLeft <= 1;
    let next = track.scrollLeft + step * direction;
    if (direction > 0 && atEnd) next = 0;
    if (direction < 0 && atStart) next = last;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: next, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <section className="homeBrands" aria-labelledby="home-brands-title">
      <div className="row">
        <h2 id="home-brands-title">Brands We Offer</h2>
        <div className="shopArrows">
          <button type="button" aria-label="Previous brands" aria-controls="home-brand-rail" onClick={() => move(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label="Next brands" aria-controls="home-brand-rail" onClick={() => move(1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <ul className="homeBrandRail" id="home-brand-rail" ref={rail}>
        {catalogue.brands.map(([key, name, logo]) => (
          <li key={key}>
            <a href={"/shop?brand=" + encodeURIComponent(key)}>
              <img src={logo} alt="" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} />
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
