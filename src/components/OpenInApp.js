"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Stores from "./Stores";

// Tries to open the post in the app. If the page is still showing after a
// moment, the app isn't installed, so it offers the download instead.
export default function OpenInApp({ href, label }) {
  const dialog = useRef(null);

  // Light dismiss for browsers without <dialog closedby> (Safari).
  useEffect(() => {
    const box = dialog.current;
    if (!box || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = box.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const down = (e) => (pressedOutside = outside(e));
    const up = (e) => pressedOutside && outside(e) && box.close();
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointerup", up);
    return () => {
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointerup", up);
    };
  }, []);

  function open() {
    let left = false;
    const away = () => (left = true);
    document.addEventListener("visibilitychange", away, { once: true });
    window.addEventListener("pagehide", away, { once: true });
    window.location.href = href;
    setTimeout(() => {
      document.removeEventListener("visibilitychange", away);
      window.removeEventListener("pagehide", away);
      if (!left && document.visibilityState === "visible") dialog.current?.showModal();
    }, 1500);
  }

  return (
    <>
      <button type="button" className="button post-open" onClick={open}>
        {label}
      </button>
      <dialog ref={dialog} className="get-app" closedby="any" aria-labelledby="get-app-title">
        <form method="dialog">
          <button className="get-app-close" aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </form>
        <Image src="/logo.png" alt="" width={573} height={576} sizes="88px" />
        <h1 id="get-app-title">Get My Loving Day</h1>
        <p>To see the full post, open it in the My Loving Day app. The app is coming soon to the App Store and Google Play.</p>
        <Stores label={false} />
      </dialog>
    </>
  );
}
