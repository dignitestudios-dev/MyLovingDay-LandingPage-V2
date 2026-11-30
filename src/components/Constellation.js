import Image from "next/image";
import { ring } from "./pentagon";

// The logo formation at hero size: the phone takes the place of the centre pentagon.
const clusters = ring(298);

export default function Constellation() {
  return (
    <div className="constellation">
      <svg viewBox="-340 -340 680 640" aria-hidden="true">
        {clusters.map(([cx, cy], c) => (
          <g
            key={c}
            className="cluster"
            style={{ "--ox": `${cx * 0.16}px`, "--oy": `${cy * 0.16}px`, "--c": c }}
          >
            {ring(31, cx, cy).map(([x, y], d) => {
              const n = c * 5 + d;
              return (
                <circle
                  key={d}
                  cx={x}
                  cy={y}
                  r="9"
                  style={{
                    // deterministic scatter, so server and client markup match
                    "--sx": `${((n * 137) % 520) - 260}px`,
                    "--sy": `${((n * 89) % 460) - 230}px`,
                    "--d": `${(n % 9) * 45}ms`,
                  }}
                />
              );
            })}
          </g>
        ))}
      </svg>
      <div className="constellation-phone">
        <Image
          src="/screens/home.webp"
          alt="My Loving Day home screen with a memory feed, family trees and albums"
          width={896}
          height={1850}
          sizes="(max-width: 900px) 40vw, 260px"
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
