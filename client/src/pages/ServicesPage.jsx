import PageBanner from "../components/common/PageBanner.jsx";
import ServiceDetail from "../components/services/ServiceDetail.jsx";
import Process from "../components/home/Process.jsx";
import CtaBanner from "../components/common/CtaBanner.jsx";

export default function ServicesPage() {
  return (
    <>
      <PageBanner variant="split" kicker="Services" title="What we build" intro="From a simple business site to a full stack web app, plus the SEO to get it found." />
      <ServiceDetail />
      <Process />
      <CtaBanner />
    </>
  );
}