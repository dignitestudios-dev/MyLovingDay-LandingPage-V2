import { Bricolage_Grotesque, Manrope } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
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
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
