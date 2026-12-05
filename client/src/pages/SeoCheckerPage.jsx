import PageBanner from "../components/common/PageBanner.jsx";
import SeoSteps from "../components/seo/SeoSteps.jsx";
import SeoCheckerForm from "../components/seo/SeoCheckerForm.jsx";
import SeoChecklist from "../components/seo/SeoChecklist.jsx";
import CtaBanner from "../components/common/CtaBanner.jsx";

export default function SeoCheckerPage() {
  return (
    <>
      <PageBanner variant="cherry" kicker="Free tool" title="Check your website's SEO score" intro="Enter your link below. We read your page and score the basics that search engines look at.">
        <SeoSteps />
      </PageBanner>
      <SeoCheckerForm />
      <SeoChecklist />
      <CtaBanner />
    </>
  );
}