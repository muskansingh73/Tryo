import Hero from "../components/home/Hero.jsx";
import TechMarquee from "../components/home/TechMarquee.jsx";
import Stats from "../components/home/Stats.jsx";
import ServicesSection from "../components/services/ServicesSection.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
import SeoBanner from "../components/home/SeoBanner.jsx";
import Process from "../components/home/Process.jsx";
import ProjectsSection from "../components/projects/ProjectsSection.jsx";
import Testimonials from "../components/home/Testimonials.jsx";
import PlansSection from "../components/plans/PlansSection.jsx";
import Faq from "../components/home/Faq.jsx";
import CtaBanner from "../components/common/CtaBanner.jsx";
import ContactForm from "../components/contact/ContactForm.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Stats />
      <ServicesSection />
      <WhyChooseUs />
      <SeoBanner />
      <Process />
      <ProjectsSection />
      <Testimonials />
      <PlansSection />
      <Faq />
      <CtaBanner />
      <ContactForm />
    </>
  );
}
