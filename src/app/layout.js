import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// Avenir Next, the typeface the app itself uses. Latin subset, converted to WOFF2.
const avenir = localFont({
  variable: "--font-avenir",
  display: "swap",
  src: [
    { path: "../fonts/AvenirNext-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/AvenirNext-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/AvenirNext-Demi.woff2", weight: "600", style: "normal" },
    { path: "../fonts/AvenirNext-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/AvenirNext-Heavy.woff2", weight: "800", style: "normal" },
  ],
  fallback: ["Avenir Next", "Avenir", "system-ui", "sans-serif"],
});

export const metadata = {
  title: "My Loving Day: connect with your loved ones",
  description:
    "Save photos, voice notes, messages and final wishes, choose who receives them and when, and let trusted friends know if you go quiet.",
};

export const viewport = {
  themeColor: "#0253b8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={avenir.variable} data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
