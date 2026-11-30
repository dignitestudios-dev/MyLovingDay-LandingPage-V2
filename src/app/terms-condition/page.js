import LegalPage from "@/components/LegalPage";
import doc from "@/content/terms.json";

export const metadata = {
  title: "Terms and conditions | My Loving Day",
  description: "The agreement that applies when you use My Loving Day.",
};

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
