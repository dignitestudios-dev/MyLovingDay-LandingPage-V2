"use client";

import { useEffect, useRef } from "react";

// Table of contents: open beside the text on wide screens, folded away on narrow ones
// so it doesn't push the text down the page.
export default function Contents({ children }) {
  const details = useRef(null);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 900px)");
    const sync = () => (details.current.open = !narrow.matches);
    sync();
    narrow.addEventListener("change", sync);
    return () => narrow.removeEventListener("change", sync);
  }, []);

  return (
    <details ref={details} open>
      <summary>On this page</summary>
      {children}
    </details>
  );
}
