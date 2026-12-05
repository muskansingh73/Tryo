import PageBanner from "../components/common/PageBanner.jsx";
import ContactInfo from "../components/contact/ContactInfo.jsx";
import ContactFormCard from "../components/contact/ContactFormCard.jsx";

export default function ContactPage() {
  return (
    <>
      <PageBanner variant="cherry" kicker="Contact us" title="Talk to Tryo" intro="Tell us about your project. We reply within 24 hours with next steps." />
      <section className="sec wrap contact-page">
        <ContactInfo />
        <ContactFormCard />
      </section>
    </>
  );
}