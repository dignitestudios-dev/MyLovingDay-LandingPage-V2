import Link from "next/link";
import { email } from "@/lib/company";
import Backdrop from "./Backdrop";
import Contents from "./Contents";

const slug = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Turns the support address inside the text into a mail link.
function linked(text) {
  return text.split(email).flatMap((part, i) =>
    i
      ? [
          <a key={i} href={`mailto:${email}`}>
            {email}
          </a>,
          part,
        ]
      : [part],
  );
}

function Blocks({ blocks }) {
  return blocks.map((block, i) =>
    block.p ? (
      <p key={i}>{linked(block.p)}</p>
    ) : (
      <ul key={i}>
        {block.list.map((item) => (
          <li key={item}>{linked(item)}</li>
        ))}
      </ul>
    ),
  );
}

export default function LegalPage({ title, summary, doc, other }) {
  return (
    <main id="main">
      <section className="page-hero textured">
        <Backdrop />
        <div className="wrap">
          <h1>{title}</h1>
          <p>{summary}</p>
        </div>
      </section>

      <div className="legal textured">
        <Backdrop tone="white" />
        <div className="wrap legal-grid">
          <nav className="legal-toc" aria-label="On this page">
            <Contents>
              <ol>
                {doc.sections.map((section) => (
                  <li key={section.title}>
                    <a href={`#${slug(section.title)}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </Contents>
          </nav>
          <article className="legal-body">
            {doc.updated && (
              <p className="legal-updated">Last updated {doc.updated}</p>
            )}
            <Blocks blocks={doc.intro} />
            {doc.sections.map((section) => (
              <section key={section.title} id={slug(section.title)}>
                <h2>{section.title}</h2>
                <Blocks blocks={section.blocks} />
              </section>
            ))}
            <p className="legal-other">
              Also read our <Link href={other.href}>{other.label}</Link>.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
