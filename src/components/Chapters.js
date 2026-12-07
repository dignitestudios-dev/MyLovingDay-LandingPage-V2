"use client";

import Image from "next/image";
import Backdrop from "./Backdrop";
import useActiveStep from "./useActiveStep";

const chapters = [
  {
    screen: "feed",
    title: "Catch the day while it’s still present",
    text: "Save photos, videos, written messages and voice notes as they happen. Record your voice over a picture, so the story stays with it.",
    alt: "Feed screen with a Christmas dinner photo post below a notice that a post was reported",
  },
  {
    screen: "albums",
    title: "Give every memory a place",
    text: "Make albums for special people and milestones. Keep recipes, music and books, and a journal of the places you’ve been or plan to go.",
    alt: "Albums screen with Travel and Recipes albums above a list of the person’s own albums",
  },
  {
    screen: "family",
    title: "Tell the story around it",
    text: "Add a title and a few words to a photo or video, with where it happened, and share it with the people you choose.",
    alt: "A Christmas dinner photo post with its location, a title and a short caption, and like, comment and share counts",
  },
  {
    screen: "home",
    title: "Bring your roots with you",
    text: "Build family trees that connect generations, and share them with the people who appear on their branches.",
    alt: "Home screen with Family Trees and Albums shortcuts",
  },
  {
    screen: "trusted",
    title: "Decide who receives what, and when",
    text: "Keep a memory private, share it with trusted people, or schedule it for an exact date or a meaningful occasion.",
    alt: "Trusted Friends screen with tabs for trusted, trusted by, and requests",
  },
  {
    screen: "memorial",
    title: "Leave your wishes in your own words",
    text: "Note the kind of service you’d like, the venue, the speakers and the music, so nobody has to guess on a hard day.",
    alt: "Memorial Services screen with service details, three music choices, flowers, special requests, donations and reception wishes",
  },
];

function Screen({ chapter, ...props }) {
  return (
    <Image
      src={`/screens/${chapter.screen}.webp`}
      alt={chapter.alt}
      width={896}
      height={1850}
      sizes="(max-width: 900px) 70vw, 340px"
      {...props}
    />
  );
}

export default function Chapters() {
  const [ref, active] = useActiveStep();

  return (
    <section id="features" className="chapters textured" ref={ref} aria-labelledby="features-title">
      <Backdrop tone="white" />
      <h2 id="features-title" className="section-title wrap">
        Everything you’d want them to have
      </h2>
      <div className="chapters-grid wrap">
        <div>
          {chapters.map((chapter, i) => (
            <article key={chapter.screen} className="chapter" data-step={i} data-active={i === active}>
              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
              <div className="chapter-inline">
                <Screen chapter={chapter} />
              </div>
            </article>
          ))}
        </div>
        <div className="chapters-stage" aria-hidden="true">
          <div className="chapters-sticky">
            <div className="chapters-halo" style={{ rotate: `${active * 72}deg` }} />
            {chapters.map((chapter, i) => (
              <div
                key={chapter.screen}
                className="chapters-screen"
                data-state={i === active ? "on" : i < active ? "past" : "next"}
              >
                <Screen chapter={chapter} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
