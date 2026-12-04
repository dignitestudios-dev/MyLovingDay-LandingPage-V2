"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const screens = [
  ["splash", "Welcome", "Explore ways My Loving Day brings enrichment and joy to the days past, and ahead of us."],
  ["home", "Home", "Family trees, albums and your latest memories are one tap from the first screen."],
  ["feed", "Memory feed", "Photos and messages from your circle, with room to like and reply."],
  ["albums", "Albums", "Travel and recipes to start with, and albums of your own for everything else."],
  ["family", "Shared memory", "A photo, a few words and the song that goes with them, ready for your circle to like and reply."],
  ["trusted", "Trusted friends", "Choose the friends and family closest to you, to inherit your albums and fulfil your final wishes."],
  ["menu", "Main menu", "Memorial services, the inactivity alert and your settings in one list."],
  ["memorial", "Memorial wishes", "Service type, venue, speakers, dress code and music, written down by you."],
];

const count = screens.length;

// Shortest way round the loop from the active screen: -3 … 4
const offset = (i, active) => ((i - active + count + 3) % count) - 3;

const INTERVAL = 3200;
const reducedMotion = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange) => {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export default function Showcase() {
  const [active, setActive] = useState(1);
  const start = useRef(null);
  const root = useRef(null);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(reducedMotion).matches, () => false);
  const [choice, setChoice] = useState(null); // the visitor's own play / pause
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false); // keyboard focus or a finger on the phones
  const playing = choice ?? !reduced;
  const running = playing && visible && !held;
  const step = (by) => setActive((a) => (a + by + count) % count);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // Restarts after every change, so a manual pick gets its full time on screen.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % count), INTERVAL);
    return () => clearTimeout(timer);
  }, [running, active]);
  const [, title, text] = screens[active];

  return (
    <div
      ref={root}
      className="showcase"
      role="group"
      aria-roledescription="carousel"
      aria-label="App screens"
      onFocus={(e) => e.target.matches(":focus-visible") && !e.target.dataset.toggle && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        className="showcase-stage"
        onPointerDown={(e) => {
          start.current = e.clientX;
          setHeld(true);
        }}
        onPointerCancel={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        onPointerUp={(e) => {
          const moved = e.clientX - (start.current ?? e.clientX);
          if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
          start.current = null;
          setHeld(false);
        }}
      >
        {screens.map(([screen, name], i) => {
          const at = offset(i, active);
          return (
            <div
              key={screen}
              className="showcase-phone"
              data-far={Math.abs(at) > 2}
              style={{ "--at": at, "--away": Math.abs(at) }}
              onClick={() => setActive(i)}
            >
              <Image
                src={`/screens/${screen}.webp`}
                alt={i === active ? `${name} screen` : ""}
                width={896}
                height={1850}
                sizes="(max-width: 900px) 60vw, 300px"
                draggable={false}
              />
            </div>
          );
        })}
      </div>

      <div className="showcase-caption">
        <button type="button" className="showcase-arrow" onClick={() => step(-1)} aria-label="Previous screen">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <div aria-live={running ? "off" : "polite"}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <button type="button" className="showcase-arrow" onClick={() => step(1)} aria-label="Next screen">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <ul className="showcase-tabs">
        <li>
          <button
            type="button"
            className="showcase-toggle"
            data-toggle="true"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5l11 7-11 7z"} />
            </svg>
          </button>
        </li>
        {screens.map(([screen, name], i) => (
          <li key={screen}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
