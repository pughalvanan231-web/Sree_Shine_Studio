import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const CATERING_ITEMS = [
  {
    title: "Corporate & Multi-Cuisine Catering",
    detail: "Authentic South Indian, North Indian, Continental & Chinese menus (Veg & Non-Veg options).",
  },
  {
    title: "Executive Lunches & Buffets",
    detail: "Dual-sided buffet setups and executive working lunches designed for conference schedules.",
  },
  {
    title: "Welcome Drinks & Refreshments",
    detail: "Welcome beverages, South Indian filter coffee, masala tea & high-tea snacks.",
  },
  {
    title: "Live Food Counters",
    detail: "Interactive chaat, dosa, pasta, grill, and dessert counters manned by experienced chefs.",
  },
  {
    title: "Gala Dinners & Hospitality",
    detail: "Multi-course banquet dining, mocktail bars, and uniformed hospitality coordination.",
  },
  {
    title: "Festive Dining & Virundhu",
    detail: "Traditional banana-leaf virundhu feasts and festive sweet spreads for office celebrations.",
  },
];

export default function CateringSection() {
  return (
    <section className="py-20 sm:py-24 bg-white border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* 3-Image Culinary Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.catering.buffet.src}
                alt={MEDIA_MANIFEST.catering.buffet.alt}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.catering.liveCounters.src}
                alt={MEDIA_MANIFEST.catering.liveCounters.alt}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.catering.galaDining.src}
                alt={MEDIA_MANIFEST.catering.galaDining.alt}
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <span className="corp-tag-amber">A-to-Z Catering &amp; Hospitality</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                Corporate Food, Catering &amp; Dining Experiences
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Strict food safety standards, uniformed service staff, and customizable menus for every corporate occasion—from morning coffee breaks to grand gala dinners.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CATERING_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1"
                >
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <Link
                to="/catering-hospitality"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#090D16] font-bold text-sm transition-colors"
              >
                <span>Explore Catering &amp; Hospitality</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
