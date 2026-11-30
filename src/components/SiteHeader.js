import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <nav className="nav-side" aria-label="Main">
          <Link className="nav-wide" href="/#features">
            Features
          </Link>
          <Link className="nav-wide" href="/#check-in">
            Check-in
          </Link>
          <Link className="nav-wide" href="/#screens">
            App screens
          </Link>
          <Link className="nav-narrow" href="/contact">
            Contact
          </Link>
        </nav>
        {/* The logo sits in the middle and hangs below the slim bar. */}
        <Link className="nav-brand" href="/">
          <Image src="/logo-full.png" alt="My Loving Day: connect with your loved ones" width={394} height={462} sizes="90px" loading="eager" />
        </Link>
        <nav className="nav-side nav-end" aria-label="More">
          <Link className="nav-wide" href="/#faq">
            Questions
          </Link>
          <Link className="nav-wide" href="/contact">
            Contact
          </Link>
          <Link className="nav-cta" href="/#get">
            Get the app
          </Link>
        </nav>
      </header>
    </>
  );
}
