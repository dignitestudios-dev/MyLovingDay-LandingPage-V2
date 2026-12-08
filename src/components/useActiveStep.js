"use client";

import { useEffect, useRef, useState } from "react";

// Tracks which [data-step] child is crossing the middle of the viewport.
// With `cycle`, small screens don't pin anything: while the section is on
// screen the steps take turns on a timer, so the diagram still tells the story.
export default function useActiveStep({ cycle = false } = {}) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const steps = section.querySelectorAll("[data-step]");

    if (cycle && window.matchMedia("(max-width: 900px)").matches) {
      let timer;
      const observer = new IntersectionObserver(
        ([entry]) => {
          clearInterval(timer);
          if (entry.isIntersecting) timer = setInterval(() => setActive((a) => (a + 1) % steps.length), 3200);
        },
        { threshold: 0.35 },
      );
      observer.observe(section);
      return () => {
        observer.disconnect();
        clearInterval(timer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [cycle]);

  return [ref, active];
}
