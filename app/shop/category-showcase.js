import { ArrowRight } from "lucide-react";

const categories = [
  { path: "interior", name: "Interior", image: "interior", alt: "Koch-Chemie Multi Interior Cleaner bottle" },
  { path: "exterior", name: "Exterior", image: "exterior", alt: "Koch-Chemie Reactive Wheel Cleaner bottle" },
  { path: "paint-care", name: "Paint Care", image: "paint-care", alt: "Koch-Chemie Fine Cut polishing compound bottle" },
  { path: "machines-tools", name: "Machines & Tools", image: "machines", alt: "ShineMate EX620 dual-action polisher" },
  { path: "paint-care/car-paint-protection-film-ppf-car-coating", name: "Paint Protection Film", image: "ppf", alt: "NAR Satin Matte paint protection film packaging" },
  { path: "paint-care/ceramic-coating", name: "Ceramic Coatings", image: "coatings", alt: "Fireball Butterfly ceramic coating product" },
  { path: "exterior/best-car-wash-shampoo-online", name: "Car Wash Shampoos", image: "shampoo", alt: "Koch-Chemie Auto Shampoo bottle" },
  { path: "interior/car-cleaning-brush", name: "Detailing Brushes", image: "brushes", alt: "CARPRO detailing brush set" },
];

export default function CategoryShowcase() {
  return (
    <section id="shop" className="categoryShowcase" aria-labelledby="product-categories-heading">
      <div className="categoryShowcaseHeader">
        <h2 id="product-categories-heading">Shop by Category</h2>
        <a href="/shop">View all products <ArrowRight aria-hidden="true" size={18} /></a>
      </div>
      <div className="categoryShowcaseGrid">
        {categories.map(({ path, name, image, alt }) => (
          <a key={path} className="categoryShowcaseCard" href={"/shop/" + path}>
            <img src={"/shop-categories/" + image + ".webp"} alt={alt} width={500} height={500} loading="lazy" decoding="async" />
            <div>
              <span>{name}</span>
              <ArrowRight aria-hidden="true" size={18} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
