import PageBanner from "../components/common/PageBanner.jsx";
import PlansSection from "../components/plans/PlansSection.jsx";
import CompareTable from "../components/plans/CompareTable.jsx";
import AddOns from "../components/plans/AddOns.jsx";
import Faq from "../components/home/Faq.jsx";
import { planFaqs } from "../data.js";

export default function PlansPage() {
  return (
    <>
      <PageBanner variant="split" kicker="Plans" title="Pick a plan" intro="Clear starting prices. We confirm a fixed quote before any work begins." />
      <PlansSection />
      <CompareTable />
      <AddOns />
      <Faq items={planFaqs} title="Pricing questions" />
    </>
  );
}