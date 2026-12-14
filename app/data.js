import { packages } from "./services";
const legacy = [
  [
    "Foam wash",
    499,
    "Exterior",
    "Foam soak, wheel cleaning and a hand-dried finish.",
  ],
  [
    "Interior deep clean",
    1499,
    "Interior",
    "Seats, floor mats, vents and dashboard cleaned.",
  ],
  [
    "Paint protection film",
    14851,
    "Protection",
    "Matte protection film applied to selected panels.",
  ],
  [
    "Machine polish",
    2499,
    "Exterior",
    "Single-stage polish to reduce light swirl marks.",
  ],
  [
    "Ceramic coating",
    9999,
    "Protection",
    "Surface preparation and a protective ceramic layer.",
  ],
  [
    "Car wash shampoo",
    449,
    "Wash",
    "500 ml · Concentrated foaming shampoo for hand washing.",
    "3402",
  ],
  [
    "Microfibre towels",
    299,
    "Accessories",
    "Pack of 2 · Soft towels for drying and buffing.",
    "6307",
  ],
  [
    "Tyre dressing kit",
    649,
    "Wheels",
    "500 ml · Tyre shine spray with foam applicator.",
    "3405",
  ],
  [
    "Wash & interior combo",
    1799,
    "Packages",
    "Foam wash and interior deep clean in one visit.",
    null,
    1,
  ],
  [
    "Tph Matt Paint Protection Film",
    14851,
    "Paint care",
    "Matte film · One unit. Confirm dimensions before pickup.",
    "39211399",
    3,
  ],
].map(([name, price, category, description, hsn, img], i) => ({
  id: i + 1,
  name,
  price,
  category,
  description,
  service: !hsn,
  code: hsn || "998714",
  img: img || i + 1,
  rate: 18,
}));
export const items = [
  ...legacy.filter((x) => !x.service),
  ...packages.filter((x) => x.price),
];
export const today = () =>
  new Date(Date.now() + 19800000).toISOString().slice(0, 10);
export const address =
  "Shop No-53, Garhi Chaukhandi, Sector-121, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301";
export function calculate(cart) {
  const lines = Object.entries(cart).map(([id, q]) => {
    const p = items.find((i) => String(i.id) === id);
    if (!p || !Number.isInteger(q) || q < 1 || q > (p.service ? 1 : 20))
      throw Error();
    const gross = p.price * q * 100,
      base = Math.round((gross * 100) / (100 + p.rate)),
      c = Math.floor((gross - base) / 2);
    return { ...p, q, gross, base, c, s: gross - base - c };
  });
  if (!lines.length) throw Error();
  return {
    lines,
    ...Object.fromEntries(
      ["gross", "base", "c", "s"].map((k) => [
        k,
        lines.reduce((a, l) => a + l[k], 0),
      ]),
    ),
  };
}
