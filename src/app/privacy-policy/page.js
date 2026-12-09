import LegalPage from "@/components/LegalPage";
import doc from "@/content/privacy.json";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "How My Loving Day collects, uses and shares personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy policy"
      summary="How we collect, use and share your personal information."
      doc={doc}
      other={{ href: "/terms-condition", label: "terms and conditions" }}
    />
  );
}
