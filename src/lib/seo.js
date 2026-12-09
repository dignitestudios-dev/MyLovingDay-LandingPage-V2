import { name } from "./company";

// The site's share card (src/app/opengraph-image.png), for pages that replace the inherited tags.
export const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "My Loving Day: the app on two phones, with the headline Stay close, today and long after.",
};

// Metadata for an inner page. Next replaces `openGraph` as a whole per page,
// so each page repeats the shared fields instead of inheriting them.
export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: name, locale: "en_US", url: path, title: `${title} | ${name}`, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: `${title} | ${name}`, description, images: [shareImage] },
  };
}
