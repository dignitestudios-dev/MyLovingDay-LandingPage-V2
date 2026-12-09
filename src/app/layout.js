import localFont from "next/font/local";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { description, name, site, tagline } from "@/lib/company";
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
  metadataBase: new URL(site),
  title: { default: tagline, template: `%s | ${name}` },
  description,
  applicationName: name,
  keywords: ["digital legacy app", "memories app", "final wishes", "voice notes", "family photos", "inactivity check-in", "trusted contacts"],
  authors: [{ name }],
  creator: name,
  publisher: name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: name, locale: "en_US", url: "/", title: tagline, description },
  twitter: { card: "summary_large_image", title: tagline, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport = {
  themeColor: "#0253b8",
  colorScheme: "light",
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
