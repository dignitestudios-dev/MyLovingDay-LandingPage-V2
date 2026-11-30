import Image from "next/image";
import Link from "next/link";
import { address, email } from "@/lib/company";
import Backdrop from "./Backdrop";
import Stores from "./Stores";

const columns = [
  [
    "Explore",
    [
      ["/#features", "Features"],
      ["/#check-in", "Inactivity check-in"],
      ["/#screens", "App screens"],
      ["/#faq", "Questions"],
    ],
  ],
  [
    "Company",
    [
      ["/contact", "Contact us"],
      ["/privacy-policy", "Privacy policy"],
      ["/terms-condition", "Terms and conditions"],
    ],
  ],
];

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="footer textured">
      <Backdrop />
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link className="logo-card" href="/">
            <Image src="/logo.png" alt="My Loving Day: connect with your loved ones" width={573} height={576} sizes="220px" />
          </Link>
          <p>A private place for your photos, voice notes, messages and final wishes.</p>
          <Stores />
        </div>
        {columns.map(([heading, links]) => (
          <nav key={heading} aria-label={heading}>
            <h2>{heading}</h2>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Get in touch</h2>
          <address>
            <a href={`mailto:${email}`}>{email}</a>
            {address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">
        My Loving Day
      </p>
      <div className="wrap footer-legal">
        <p>© 2026 My Loving Day. All rights reserved.</p>
      </div>
    </footer>
  );
}
