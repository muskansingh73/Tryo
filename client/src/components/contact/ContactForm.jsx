import ContactFormCard from "./ContactFormCard.jsx";

export default function ContactForm() {
  return (
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2>Let's build your website</h2>
          <p className="sub">Tell us what you need and we will reply within 24 hours.</p>
          <p className="sub"><b>Email:</b> hello@tryo.com<br /><b>Phone:</b> +91 00000 00000</p>
        </div>
        <ContactFormCard />
      </div>
    </section>
  );
}