import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "./style.css";
export const metadata = {
  title: "AGA Car Sky | Car Detailing & Car Care Products in Noida",
  description:
    "Book a wash, interior detailing or paint protection at Sector 121, Noida. Shop car care products for workshop pickup.",
  icons: { icon: "/brand.png" },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
