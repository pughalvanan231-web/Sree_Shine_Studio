import { Link } from "react-router-dom";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import FoundersSection from "../components/FoundersSection";
import { COMPANY_PROFILE } from "../content/company";
import { DIVISION_META } from "../content/serviceCatalog";
import { MEDIA_MANIFEST } from "../content/mediaManifest";

const EVENT_CAPABILITIES = [
  DIVISION_META["corporate-events"],
  DIVISION_META["catering-hospitality"],
  {
    key: "a-z-events",
    badge: "Turnkey Celebrations",
    label: "A-Z Wedding & Celebration Management",
    description:
      "Complete end-to-end coordination covering decor, flowers & malai, panthal, catering, photography, music, guest hospitality, return gifts, and live streaming.",
    basePath: "/corporate-events/a-z-events",
  },
].filter(Boolean);

const EVENT_ADVANTAGES = [
  {
    id: "single-window-events",
    title: "Single-Window Event Execution",
    description:
      "Stage production, floral decor, audio-visuals, catering, photography, and guest logistics coordinated by one dedicated team.",
  },
  {
    id: "cultural-corporate",
    title: "Weddings, Ceremonies & Corporate Galas",
    description:
      "From traditional Tamil weddings, receptions, and muhurthams to conferences, product launches, and annual award nights.",
  },
  {
    id: "hospitality-hygiene",
    title: "Hospitality & Culinary Excellence",
    description:
      "Traditional banana-leaf feasts, live buffet counters, and uniformed hospitality teams built for warmth and scale.",
  },
  {
    id: "tamil-nadu-coverage",
    title: "Dedicated Regional Operations",
    description:
      "Full on-ground vendor networks and production crews across Coimbatore, Tiruppur, Erode, and wider Tamil Nadu.",
  },
];

const EVENT_METRICS = [
  { label: "Events & Celebrations Executed", value: "25+" },
  { label: "End-to-End Event Services", value: "A–Z" },
  { label: "On-Ground Coordination", value: "100%" },
  { label: "Service Coverage", value: "Coimbatore · Tiruppur · Erode" },
];

export default function EventsAboutPage() {
  return (
    <>
      <SeoMeta
        title="About Us — Sunshine Event Management"
        description="Learn about Sunshine Event Management: turnkey weddings, corporate gatherings, stage production, catering & hospitality across Tamil Nadu."
        canonicalPath="/events/about"
      />

      <div className="min-h-screen bg-[#0a0a0a] text-[#ECE5D8]">
        {/* Header */}
        <section className="pt-28 sm:pt-32 pb-14 sm:pb-16 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
                About Sunshine Events
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#ECE5D8] leading-tight">
                One Partner Across Weddings, Corporate Events &amp; Hospitality
              </h1>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                Sunshine Event Management is your single-window partner for bespoke weddings, traditional ceremonies, conferences, product launches, award nights, and A-to-Z catering &amp; hospitality across Tamil Nadu.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#121212]">
                <ResponsiveImage
                  src={MEDIA_MANIFEST.corporateEvents.stageLighting.src}
                  alt={MEDIA_MANIFEST.corporateEvents.stageLighting.alt}
                  priority={true}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Event Capabilities */}
        <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
                Our Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
                Complete Event &amp; Hospitality Divisions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EVENT_CAPABILITIES.map((div) => (
                <Link
                  key={div.key}
                  to={div.basePath}
                  className="group rounded-xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/50 p-6 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#C8A25D] font-bold block">
                      {div.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#ECE5D8] group-hover:text-[#C8A25D] transition-colors">
                      {div.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {div.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8A25D]">
                    <span>Explore Division</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* A-to-Z Advantage & Regional Hubs */}
        <section className="py-16 sm:py-20 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
                Why Sunshine Events
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
                The A-to-Z Event Advantage
              </h2>
              <div className="space-y-3 pt-1">
                {EVENT_ADVANTAGES.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#121212] border border-white/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C8A25D] shrink-0 mt-1" />
                    <div>
                      <h3 className="text-sm font-bold text-[#ECE5D8]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
                Service Regions &amp; Benchmarks
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
                Serving Coimbatore, Tiruppur, Erode &amp; Tamil Nadu
              </h2>
              <div className="space-y-2.5">
                {COMPANY_PROFILE.regionalStrength.hubs.map((hub) => (
                  <div
                    key={hub.city}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#121212] border border-white/10"
                  >
                    <MapPin className="w-4 h-4 text-[#C8A25D] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#ECE5D8]">{hub.city}</h3>
                      <p className="text-xs text-[#9CA3AF]">{hub.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {EVENT_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-[#121212] border border-white/10"
                  >
                    <span className="text-base font-extrabold text-[#C8A25D] block">
                      {m.value}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FoundersSection variant="events" />

        <section className="py-14 bg-[#0a0a0a] border-t border-white/10 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
              Ready to Plan Your Next Event?
            </h2>
            <Link
              to="/events/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#C8A25D] hover:bg-[#DFB873] text-black text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
