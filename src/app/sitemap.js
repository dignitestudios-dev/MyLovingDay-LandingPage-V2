import { site } from "@/lib/company";

const pages = [
  ["/", 1, "weekly"],
  ["/contact", 0.5, "yearly"],
  ["/privacy-policy", 0.3, "yearly"],
  ["/terms-condition", 0.3, "yearly"],
];

export default function sitemap() {
  return pages.map(([path, priority, changeFrequency]) => ({ url: `${site}${path}`, changeFrequency, priority }));
}
