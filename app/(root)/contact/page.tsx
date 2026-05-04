import { MarketingPage } from "@/components/layout/MarketingPage";
import { ContactForm } from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <MarketingPage
      eyebrow="Contact"
      title="Let’s build the impossible"
      subtitle="Tell us what you’re shipping. We’ll reply with next steps, a rough timeline, and the honest risks — no fluff."
    >
      <ContactForm />
    </MarketingPage>
  );
}
