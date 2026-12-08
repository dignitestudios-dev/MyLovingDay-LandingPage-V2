// Reads a post shared from the app. The app shares links like
// /posts/<id>?d=<base64 JSON { t: title, c: caption, i: image, ty: type }>,
// and older links may carry the same fields as plain query parameters.

export const types = {
  post: {
    label: "Post",
    badge: "Shared memory",
    headline: "Where every memory finds a safe home",
    text: "Someone shared this memory with you from My Loving Day, where families keep their photos, videos and stories together.",
    fallbackTitle: "A cherished family memory",
    fallbackCaption: "A special memory kept with love on My Loving Day, for the people who matter most.",
  },
  family: {
    label: "Family tree",
    badge: "Shared family tree",
    headline: "A family tree, kept with love",
    text: "See the generations, the connections and the people behind them, gathered in one place for the family to come.",
    fallbackTitle: "Family tree",
    fallbackCaption: "A family tree of loved ones and the connections between them, kept on My Loving Day.",
  },
  album: {
    label: "Album",
    badge: "Shared album",
    headline: "A photo album worth keeping",
    text: "Milestones, everyday moments and the photos you return to, collected into albums the family can open together.",
    fallbackTitle: "Family photo album",
    fallbackCaption: "A collection of family photos and memories kept with love on My Loving Day.",
  },
  angel_video: {
    label: "Angel video",
    badge: "Shared angel video",
    headline: "A message to hold on to",
    text: "Angel videos keep a voice, a face and the words that matter, ready for the people they were recorded for.",
    fallbackTitle: "Angel video",
    fallbackCaption: "A heartfelt video message kept safe on My Loving Day.",
  },
};

const first = (value) => (Array.isArray(value) ? value[0] : value);

function decode(d) {
  try {
    const json = Buffer.from(d.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
    const data = JSON.parse(json);
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

// Only show images served over http(s), never data: or javascript: URLs.
function safeImage(src) {
  try {
    const url = new URL(src);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

const text = (value) => (typeof value === "string" ? value.trim() : "");

export function readPost(id, query) {
  const d = first(query.d);
  const data = d ? decode(d) : null;
  const pick = (key, ...names) => text(data?.[key]) || names.map((n) => text(first(query[n]))).find(Boolean) || "";

  const typeName = pick("ty", "type", "ty").toLowerCase();
  const type = types[typeName] ? typeName : "post";
  const meta = types[type];
  const demo = id === "demo" || ["1", "true"].includes(first(query.demo));

  const title = pick("t", "t", "title");
  const caption = pick("c", "c", "caption", "desc");
  const image = safeImage(pick("i", "i", "image"));

  const missing = id === "404" || id === "not-found" || (d && !data) || (!demo && !title && !caption && !image && !types[typeName]);

  return {
    id,
    type,
    meta,
    missing,
    title: title || meta.fallbackTitle,
    caption: caption || (demo ? meta.fallbackCaption : ""),
    image: image || (demo ? "/posts/demo.webp" : null),
    appLink: `lovingday://posts/${encodeURIComponent(id || "1")}${d ? `?d=${encodeURIComponent(d)}` : ""}`,
  };
}
