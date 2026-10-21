import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({ variable: "--font-sans-app", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-display-app", subsets: ["latin"] });

export const metadata = {
  title: "Reno Technologies | Business Software Solutions",
  description:
    "Reno Technologies builds web, mobile and desktop business software: POS, inventory, sales, purchase, accounts, HR and more for retail, distribution and medical businesses. Offices in Rawalpindi and Birmingham.",
};

export const viewport = { themeColor: "#07131b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
