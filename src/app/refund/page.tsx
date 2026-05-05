import { LegalPage } from "@/components/seo/legal-page";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Refund Policy | PromptBazaar",
  description: "Refund and support notes for PromptBazaar digital prompt access and the ₹199 All Access Pass.",
  path: "/refund",
});

export default function Page() {
  return <LegalPage title="Refund Policy"><p>PromptBazaar is a digital product. Refund and access issues are reviewed by support based on payment status, access status and the details shared by the customer.</p><p>If you face an access problem after payment, contact support with your order email, phone number and payment reference so the team can verify it.</p></LegalPage>;
}
