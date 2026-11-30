// The rounded pentagon shapes from the app's splash screen, used behind sections.
// The parent needs `position: relative; isolation: isolate` (the .textured class).
export default function Backdrop({ tone = "blue" }) {
  return (
    <div className="backdrop" data-tone={tone} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
