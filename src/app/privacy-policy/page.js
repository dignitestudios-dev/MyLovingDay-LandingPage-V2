import LegalPage from "@/components/LegalPage";
import doc from "@/content/privacy.json";

export const metadata = {
  title: "Privacy policy | My Loving Day",
  description: "How My Loving Day collects, uses and shares personal information.",
};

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
