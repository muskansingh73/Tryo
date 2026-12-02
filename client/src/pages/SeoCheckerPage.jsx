import PageBanner from "../components/common/PageBanner.jsx";
import SeoCheckerForm from "../components/seo/SeoCheckerForm.jsx";

export default function SeoCheckerPage() {
  return (
    <>
      <PageBanner kicker="SEO checker" title="Check your website's SEO score" intro="Enter your link below. We read your page and score the basics that search engines look at." />
      <SeoCheckerForm />
    </>
  );
}
