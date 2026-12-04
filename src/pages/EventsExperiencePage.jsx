import SeoMeta from "../components/SeoMeta";
import FlolapoHero from "../components/FlolapoHero";
import FlolapoShowcaseGallery from "../components/FlolapoShowcaseGallery";
import FlolapoManifesto from "../components/FlolapoManifesto";
import CustomerReviews from "../components/CustomerReviews";
import FlolapoMovingGallery from "../components/FlolapoMovingGallery";
import FoundersSection from "../components/FoundersSection";
import FlolapoContactBoxes from "../components/FlolapoContactBoxes";

/**
 * EventsExperiencePage (/events)
 * Dark editorial Flolapo-style showcase for Sunshine Corporate Event Management & Catering.
 */
export default function EventsExperiencePage() {
  return (
    <div className="bg-[#0a0a0a] text-[#ECE5D8]">
      <SeoMeta
        title="Corporate Event Management & Catering | Sunshine Corporate"
        description="Turnkey corporate event production, conferences, product launches, award nights, and A-to-Z catering & hospitality."
        canonicalPath="/events"
      />
      <FlolapoHero />
      <FlolapoShowcaseGallery />
      <FlolapoManifesto />
      <CustomerReviews />
      <FlolapoMovingGallery />
      <FoundersSection variant="events" />
      <FlolapoContactBoxes />
    </div>
  );
}
