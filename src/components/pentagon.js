// Geometry taken from the app logo: five groups of five dots around one pentagon.
const round = (n) => Math.round(n * 100) / 100;

export function ring(radius, cx = 0, cy = 0) {
  return Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return [round(cx + radius * Math.cos(a)), round(cy + radius * Math.sin(a))];
  });
}

export function pentagonPath(radius, cx = 0, cy = 0) {
  return `M${ring(radius, cx, cy).join("L")}Z`;
}
