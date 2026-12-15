import { notFound } from "next/navigation";
import Store from "../../store";
import Shop from "../shop";
import nav from "../data/nav.json";

const categories = new Map(
  nav.groups.flatMap(([key, title, sub]) => [
    [key, title],
    ...sub.map((id) => [key + "/" + id, nav.labels[id]]),
  ]),
);

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { category: [] },
    ...Array.from(categories.keys(), (key) => ({ category: key.split("/") })),
  ];
}

export async function generateMetadata({ params }) {
  const { category = [] } = await params;
  return {
    title:
      (categories.get(category.join("/")) || "Car Care Products") +
      " | Car Sky Auto Services",
  };
}

export default async function ShopPage({ params }) {
  const { category = [] } = await params;
  const path = category.join("/");
  if (path && !categories.has(path)) notFound();
  return (
    <Store showWorkshopProducts={!path}>
      <Shop
        key={path}
        category={category}
        title={categories.get(path) || "Car care products"}
      />
    </Store>
  );
}
