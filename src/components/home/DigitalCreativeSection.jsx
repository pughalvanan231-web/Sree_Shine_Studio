import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const CREATIVE_CARDS = [
  {
    title: "Digital Marketing & SEO",
    detail: "Data-driven SEO, search visibility, and full-funnel digital marketing built for measurable ROI.",
    image: MEDIA_MANIFEST.itDigital.digitalMarketing,
    href: "/creative-digital/digital-marketing",
  },
  {
    title: "Social Media & Paid Ads",
    detail: "Social media management, Google & Meta advertising campaigns, and B2B lead generation funnels.",
    image: MEDIA_MANIFEST.itDigital.socialMedia,
    href: "/creative-digital/google-meta-advertising",
  },
  {
    title: "Branding & Graphic Design",
    detail: "Corporate brand identity systems, logos, social creatives, and event visual collaterals.",
    image: MEDIA_MANIFEST.itDigital.graphicBranding,
    href: "/creative-digital/corporate-branding",
  },
  {
    title: "Brochures & Presentations",
    detail: "Executive pitch decks, company profiles, product catalogs, and print-ready corporate brochures.",
    image: MEDIA_MANIFEST.itDigital.brochureDesign,
    href: "/creative-digital/presentation-brochure-design",
  },
];

export default function DigitalCreativeSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="corp-tag-blue">Digital Marketing &amp; Creative</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Performance Marketing, Branding &amp; Creative Design
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              SEO, Google &amp; Meta campaigns, B2B lead generation, corporate branding, and executive presentation design aligned to one growth strategy.
            </p>
          </div>
          <Link
            to="/creative-digital"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
          >
            <span>Explore Creative &amp; Digital</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CREATIVE_CARDS.map((card) => (
            <Link
              key={card.title}
              to={card.href}
              className="group corp-card-light overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E2E8F0]">
                <ResponsiveImage
                  src={card.image.src}
                  alt={card.image.alt}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {card.detail}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
