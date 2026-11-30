"use client";

import Link from "next/link";
import { useRef } from "react";

const links = [
  ["/#features", "Features"],
  ["/#check-in", "Safety"],
  ["/#screens", "Screens"],
  ["/#faq", "FAQ"],
  ["/contact", "Contact"],
];

// The browser handles opening, Escape and tap-outside through the popover attribute.
export default function MobileMenu() {
  const panel = useRef(null);

  return (
    <nav className="nav-side nav-narrow" aria-label="Main">
      <button type="button" className="menu-button" popoverTarget="site-menu">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        Menu
      </button>
      <ul
        ref={panel}
        id="site-menu"
        className="menu-panel"
        popover="auto"
        // A link to a section of the same page would otherwise leave the menu open over it.
        onClick={(e) => e.target.closest("a") && panel.current.hidePopover?.()}
      >
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
      {/* Browsers without popover support jump to the footer links instead. */}
      <a className="menu-fallback" href="#site-footer">
        Menu
      </a>
    </nav>
  );
}
