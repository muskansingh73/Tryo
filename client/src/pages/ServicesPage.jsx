import PageBanner from "../components/common/PageBanner.jsx";
import ServicesSection from "../components/services/ServicesSection.jsx";

export default function ServicesPage() {
  return (
    <>
      <PageBanner kicker="Services" title="What we build" intro="From a simple business site to a full stack web app, plus the SEO to get it found." />
      <ServicesSection />
    </>
  );
}
