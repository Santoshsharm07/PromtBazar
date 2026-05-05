import { LegalPage } from "@/components/seo/legal-page";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Privacy Policy | PromptBazaar",
  description: "Read how PromptBazaar handles account, lead, payment and support information for its digital AI prompt marketplace.",
  path: "/privacy",
});

export default function Page() {
  return <LegalPage title="Privacy Policy"><p>PromptBazaar collects only the information needed to provide accounts, access, support, lead forms and payment records. Do not submit sensitive personal data inside prompts unless you are comfortable processing it through your chosen AI tool.</p><p>Payment processing details are handled through the configured payment provider. We do not ask you to share card details directly with PromptBazaar support.</p></LegalPage>;
}
