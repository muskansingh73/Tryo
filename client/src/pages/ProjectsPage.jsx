import PageBanner from "../components/common/PageBanner.jsx";
import CaseStudies from "../components/projects/CaseStudies.jsx";
import Testimonials from "../components/home/Testimonials.jsx";
import CtaBanner from "../components/common/CtaBanner.jsx";

export default function ProjectsPage() {
  return (
    <>
      <PageBanner variant="dark" kicker="Projects" title="Our work, and the results" intro="Real problems, what we built, and what changed for the business." />
      <CaseStudies />
      <Testimonials />
      <CtaBanner />
    </>
  );
}