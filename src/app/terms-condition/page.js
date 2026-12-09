import LegalPage from "@/components/LegalPage";
import doc from "@/content/terms.json";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms and conditions",
  description: "The agreement that applies when you use My Loving Day.",
  path: "/terms-condition",
});

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms and conditions"
      summary="The agreement that applies when you use My Loving Day."
      doc={doc}
      other={{ href: "/privacy-policy", label: "privacy policy" }}
    />
  );
}
