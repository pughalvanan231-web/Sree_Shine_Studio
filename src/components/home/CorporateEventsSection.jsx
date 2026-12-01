import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const EVENT_CARDS = [
  {
    code: "01",
    title: "Conferences, Seminars & Dealer Meets",
    description:
      "Business meetings, industry summits, and partner gatherings with full AV setup, LED walls, stage production, and hospitality.",
    image: MEDIA_MANIFEST.corporateEvents.conferences,
    href: "/corporate-events/conferences-seminars",
  },
  {
    code: "02",
    title: "Product Launches & Brand Reveals",
    description:
      "Grand unveiling events designed to generate media buzz, featuring synchronized lighting, 3D teasers, and VIP hosting.",
    image: MEDIA_MANIFEST.corporateEvents.productLaunches,
    href: "/corporate-events/product-launches",
  },
  {
    code: "03",
    title: "Annual Day & Award Nights",
    description:
      "Company milestone celebrations and employee recognition ceremonies with red-carpet themes, engraved trophies, and entertainment.",
    image: MEDIA_MANIFEST.corporateEvents.annualDay,
    href: "/corporate-events/annual-day-award-nights",
  },
  {
    code: "04",
    title: "Team Building & Corporate Outings",
    description:
      "Energizing one-day picnics, curated resort stays, travel logistics, and facilitator-led team-building games.",
    image: MEDIA_MANIFEST.corporateEvents.teamBuilding,
    href: "/corporate-events/team-building-corporate-outings",
  },
  {
    code: "05",
    title: "Office Festive Celebrations",
    description:
      "In-office thematic decorations, cultural programs, and interactive employee activities for Diwali, Pongal, Christmas, and Women's Day.",
    image: MEDIA_MANIFEST.corporateEvents.festive,
    href: "/corporate-events/office-festive-celebrations",
    spanTwo: true,
  },
];

export default function CorporateEventsSection() {
  return (
    <section id="events" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="corp-tag-amber">Event Management Division</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Types of Corporate Events We Organize
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            From high-stakes boardroom summits and dealer meets to vibrant festive celebrations, we craft experiences that inspire teams and impress stakeholders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENT_CARDS.map((card) => (
            <Link
              key={card.code}
              to={card.href}
              className={`group corp-card-light overflow-hidden flex flex-col ${
                card.spanTwo ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#E2E8F0] ${
                  card.spanTwo ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]"
                }`}
              >
                <ResponsiveImage
                  src={card.image.src}
                  alt={card.image.alt}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] font-extrabold text-sm flex items-center justify-center shadow-sm">
                  {card.code}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706]">
                  <span>View Event Service</span>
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
