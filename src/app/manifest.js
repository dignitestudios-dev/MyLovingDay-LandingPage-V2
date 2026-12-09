export default function manifest() {
  return {
    name: "My Loving Day",
    short_name: "My Loving Day",
    description: "Save photos, voice notes, messages and final wishes for the people you love.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0253b8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
