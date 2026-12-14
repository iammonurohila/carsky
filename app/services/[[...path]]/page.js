import Store from "../../store";
import { groups } from "../../services";
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    { path: [] },
    ...groups.flatMap((g) => [
      { path: [g.slug] },
      ...g.plans.map((p) => ({ path: [g.slug, p.slug] })),
    ]),
  ];
}
export async function generateMetadata({ params }) {
  const [g, p] = (await params).path || [];
  const group = groups.find((x) => x.slug === g),
    plan = group?.plans.find((x) => x.slug === p);
  return {
    title:
      (plan?.name || group?.name || "Car services") +
      " in Noida | Car Sky Auto Services",
    description:
      plan?.description ||
      group?.summary ||
      "Explore Noida workshop packages, compare service plans and request a slot.",
  };
}
export default async function Page({ params }) {
  return (
    <Store initial={"services/" + ((await params).path || []).join("/")} />
  );
}
