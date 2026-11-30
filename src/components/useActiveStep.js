"use client";

import { useEffect, useRef, useState } from "react";

// Tracks which [data-step] child is crossing a reading line in the viewport.
// On small screens the line sits lower, below the pinned check-in diagram.
export default function useActiveStep() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const line = window.matchMedia("(max-width: 900px)").matches ? 70 : 50;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        }
      },
      { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
    );
    ref.current?.querySelectorAll("[data-step]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return [ref, active];
}
