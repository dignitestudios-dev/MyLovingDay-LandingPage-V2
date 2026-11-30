import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        {/* Wide screens show the links on both sides of the logo; narrow ones get the menu. */}
        <nav className="nav-side nav-wide" aria-label="Main">
          <Link href="/#features">Features</Link>
          <Link href="/#check-in">Safety</Link>
          <Link href="/#screens">Screens</Link>
        </nav>
        <MobileMenu />
        {/* The logo sits in the middle and hangs below the slim bar. */}
        <Link className="nav-brand" href="/">
          <Image src="/logo-full.png" alt="My Loving Day: connect with your loved ones" width={394} height={462} sizes="90px" loading="eager" />
        </Link>
        <nav className="nav-side nav-end" aria-label="More">
          <Link className="nav-wide" href="/#faq">
            FAQ
          </Link>
          <Link className="nav-wide" href="/contact">
            Contact
          </Link>
          <Link className="nav-cta" href="/#get">
            Get app
          </Link>
        </nav>
      </header>
    </>
  );
}
