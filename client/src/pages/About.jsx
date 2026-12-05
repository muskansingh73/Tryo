import PageBanner from "../components/common/PageBanner.jsx";
import AboutStory from "../components/about/AboutStory.jsx";
import MissionVision from "../components/about/MissionVision.jsx";
import Values from "../components/about/Values.jsx";
import Timeline from "../components/about/Timeline.jsx";
import Team from "../components/about/Team.jsx";
import CtaBanner from "../components/common/CtaBanner.jsx";

export default function About() {
  return (
    <>
      <PageBanner variant="dark" kicker="About us" title="A small team that builds and ranks websites" intro="Tryo combines web development and SEO, so your site is built to be found from day one." />
      <AboutStory />
      <MissionVision />
      <Values />
      <Timeline />
      <Team />
      <CtaBanner />
    </>
  );
}