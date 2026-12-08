"use client";

import Backdrop from "./Backdrop";
import { pentagonPath, ring } from "./pentagon";
import useActiveStep from "./useActiveStep";

const steps = [
  {
    title: "You go quiet",
    text: "Life gets busy, or something is wrong. The app notices that you haven’t been around for a while.",
  },
  {
    title: "The app checks on you",
    text: "An inactivity check-up reaches out to see whether you’re still there.",
  },
  {
    title: "Your trusted people hear about it",
    text: "If you still don’t respond, the friends you chose are notified, so someone can reach out.",
  },
];

const friends = ring(150);

export default function CheckIn() {
  const [ref, active] = useActiveStep({ cycle: true });

  return (
    <section id="check-in" className="checkin textured" ref={ref} aria-labelledby="checkin-title">
      <Backdrop />
      <div className="wrap checkin-grid">
        <div className="checkin-visual" data-phase={active}>
          <svg viewBox="-200 -200 400 390" aria-hidden="true">
            {friends.map(([x, y], i) => (
              <line key={i} x1="0" y1="0" x2={x} y2={y} pathLength="1" style={{ "--i": i }} />
            ))}
            <path className="pulse" d={pentagonPath(52)} />
            <path className="you" d={pentagonPath(44)} />
            {friends.map(([cx, cy], i) => (
              <g key={i} className="friend" style={{ "--i": i }}>
                {ring(21, cx, cy).map(([x, y], d) => (
                  <circle key={d} cx={x} cy={y} r="6.5" />
                ))}
              </g>
            ))}
          </svg>
        </div>
        <div>
          <header className="checkin-head">
            <h2 id="checkin-title" className="section-title">
              If you go quiet, someone notices
            </h2>
            <p>
              The optional inactivity check-in is a loving safety net between you and the people you trust.
            </p>
          </header>
          <ol className="checkin-steps">
            {steps.map((step, i) => (
              <li key={step.title} data-step={i} data-active={i === active}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
