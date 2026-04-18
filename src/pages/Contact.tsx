import PageHero from "../sections/PageHero";
import ContactSection from "../sections/ContactSection";

export default function ContactPage() {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="Contact"
        title="Talk to experts who understand real plant challenges."
        subtitle="Share your requirement and we’ll respond with a clear next step—diagnosis, site visit, or proposal-ready scope."
      />
      <ContactSection />
    </div>
  );
}

