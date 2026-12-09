import Link from "next/link";
import Backdrop from "@/components/Backdrop";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-hero textured">
        <Backdrop />
        <div className="wrap">
          <h1>Page not found</h1>
          <p>The link may be old, or the page may have moved. Head back to the start and we’ll help you from there.</p>
          <Link className="button" href="/">
            Go to the homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
