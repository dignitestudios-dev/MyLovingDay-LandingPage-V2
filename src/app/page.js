import Image from "next/image";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Chapters from "@/components/Chapters";
import CheckIn from "@/components/CheckIn";
import Constellation from "@/components/Constellation";
import InView from "@/components/InView";
import JsonLd from "@/components/JsonLd";
import { pentagonPath } from "@/components/pentagon";
import Showcase from "@/components/Showcase";
import Stores from "@/components/Stores";
import Words from "@/components/Words";
import { address, description, email, name, site } from "@/lib/company";

const statement =
  "Some things are too important to leave in a camera roll. Your voice, your recipes, the story behind that photo. My Loving Day keeps them safe and carries your love across time.".split(
    " ",
  );

const voices = [
  ["I heard the app sends a loving nudge to your friends if they haven’t been active, like a digital guardian angel!", "Olivia Oliver", "On the inactivity check-in"],
  ["Word is, you can choose exactly who gets your memories and when. It’s like creating your own legacy timeline!", "Flyn", "On choosing who receives what"],
  ["I have heard that you can record your voice with a photo. OMG, that’s great!", "Charle", "On voice with a photo"],
  ["Did you hear? This app can notify your friends if you go off the grid for months!", "Noah Liam", "On letting friends know"],
];

const faqs = [
  ["What is My Loving Day?", "A secure digital platform to store and share cherished memories, heartfelt messages and final wishes with your loved ones. It helps you create a lasting legacy that brings comfort and connection."],
  ["How do I keep my memories private?", "You control your privacy settings. Choose which memories stay completely private, which are shared only with trusted friends or family, and which are visible more broadly."],
  ["Can I schedule when my memories are shared?", "Yes. Set an exact date and time, or have them released on meaningful occasions."],
  ["Can family and friends help create memories?", "Yes. Invite people you trust to contribute photos, videos and notes, so a collection is built together."],
  ["What can I store?", "Photos, videos, voice recordings, written notes and special messages."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site}/#organization`,
      name,
      url: site,
      logo: `${site}/logo.png`,
      email,
      address: { "@type": "PostalAddress", streetAddress: address[1], addressLocality: "Thomasville", addressRegion: "GA", postalCode: "31792", addressCountry: "US" },
    },
    { "@type": "WebSite", "@id": `${site}/#website`, url: site, name, description, inLanguage: "en", publisher: { "@id": `${site}/#organization` } },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
  ],
};

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={structuredData} />
      <section id="top" className="hero textured">
        <Backdrop />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Stay close, today and long after</h1>
            <p>
              Keep your photos, voice notes, messages and wishes in one private place, and choose exactly who receives
              them and when.
            </p>
            <Stores />
            <a className="button" href="#features">
              See how it works
            </a>
          </div>
          <Constellation />
        </div>
      </section>

      <section className="statement textured" aria-label="Why My Loving Day">
        <Backdrop tone="white" />
        <div className="statement-sticky">
          <p className="wrap" style={{ "--n": statement.length }}>
            {statement.map((word, i) => (
              <span key={i} style={{ "--i": i }}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <Chapters />
      <CheckIn />

      <section id="screens" className="screens textured" aria-labelledby="screens-title">
        <Backdrop />
        <header className="wrap section-head">
          <h2 id="screens-title" className="section-title">
            A look inside
          </h2>
          <p>Swipe to explore the possibilities by being a part of the My Loving Day community.</p>
        </header>
        <Showcase />
      </section>

      <section className="voices textured" aria-labelledby="voices-title">
        <Backdrop tone="white" />
        <div className="wrap">
          <InView as="header" className="section-head">
            <h2 id="voices-title" className="section-title">
              <Words text="Word is getting around" />
            </h2>
            <p>What people are saying while they wait for the app.</p>
          </InView>
          <ul>
            {voices.map(([quote, name, topic]) => (
              <InView as="li" key={name}>
                <blockquote>{quote}</blockquote>
                <footer>
                  <span className="avatar" aria-hidden="true">
                    <svg viewBox="-24 -24 48 48">
                      <path d={pentagonPath(21)} />
                    </svg>
                    {name[0]}
                  </span>
                  <span>
                    <strong>{name}</strong>
                    {topic}
                  </span>
                </footer>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="faq wrap" aria-labelledby="faq-title">
        <div>
          <h2 id="faq-title" className="section-title">
            Good questions
          </h2>
          <p>
            Something else on your mind? <Link href="/contact">Ask us</Link>.
          </p>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="get" className="closing" aria-labelledby="get-title">
        <div className="wrap">
          <InView className="closing-panel textured">
            <Backdrop />
            <div className="closing-copy">
              <h2 id="get-title">
                <Words text="Make today one they can keep" />
              </h2>
              <p>
                My Loving Day is almost ready for your phone. Start thinking about the first photo, the first voice note,
                and who you want to have them.
              </p>
              <Stores />
              <Link className="button" href="/contact">
                Ask us about the launch
              </Link>
            </div>
            <div className="closing-phones" aria-hidden="true">
              <Image src="/screens/splash.webp" alt="" width={896} height={1850} sizes="260px" />
              <Image src="/screens/home.webp" alt="" width={896} height={1850} sizes="260px" />
            </div>
          </InView>
        </div>
      </section>
    </main>
  );
}
