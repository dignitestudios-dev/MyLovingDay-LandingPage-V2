import { site } from "@/lib/company";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/post/", "/posts/"] }],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
