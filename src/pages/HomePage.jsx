import SeoMeta from "../components/SeoMeta";
import HomeHero from "../components/home/HomeHero";
import BusinessIntroSection from "../components/home/BusinessIntroSection";
import AtoZValueSection from "../components/home/AtoZValueSection";
import CorporateEventsSection from "../components/home/CorporateEventsSection";
import CateringSection from "../components/home/CateringSection";
import ItDigitalSection from "../components/home/ItDigitalSection";
import DigitalCreativeSection from "../components/home/DigitalCreativeSection";
import VisualMerchandisingSection from "../components/home/VisualMerchandisingSection";
import WhyShineSection from "../components/home/WhyShineSection";
import HomeProcessSection from "../components/home/HomeProcessSection";
import OurWorkPreviewSection from "../components/home/OurWorkPreviewSection";
import ClosingCtaSection from "../components/home/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <SeoMeta
        title="Sunshine Corporate | IT Services & Event Management"
        description="Empowering Brands Through Smart Technology & Iconic Events. Your single-window partner for corporate events, catering & hospitality, IT development, digital marketing, and visual merchandising."
        canonicalPath="/home"
      />
      <HomeHero />
      <BusinessIntroSection />
      <AtoZValueSection />
      <CorporateEventsSection />
      <CateringSection />
      <ItDigitalSection />
      <DigitalCreativeSection />
      <VisualMerchandisingSection />
      <WhyShineSection />
      <HomeProcessSection />
      <OurWorkPreviewSection />
      <ClosingCtaSection />
    </>
  );
}
