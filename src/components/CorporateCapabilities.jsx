const CORPORATE_EVENTS = [
  {
    num: "01",
    title: "Conferences, Seminars & Dealer Meets",
    description:
      "Seamless execution of business meetings, industry summits, and partner gatherings with full AV setup, stage production, and hospitality.",
  },
  {
    num: "02",
    title: "Product Launches",
    description:
      "Grand unveiling events for new products or brand announcements designed to generate media buzz and captivate your target audience.",
  },
  {
    num: "03",
    title: "Annual Day & Award Nights",
    description:
      "Glamorous company milestone celebrations and employee recognition ceremonies complete with entertainment, trophies, and red-carpet themes.",
  },
  {
    num: "04",
    title: "Team Building & Corporate Outings",
    description:
      "Energizing one-day picnics, curated resort stays, and engaging team-building games that boost morale and workplace collaboration.",
  },
  {
    num: "05",
    title: "Office Festive Celebrations",
    description:
      "Vibrant in-office thematic decorations, cultural programs, and interactive employee activities tailored for Diwali, Pongal, Christmas, and Women's Day.",
    spanTwo: true,
  },
];

const IT_SERVICES = [
  {
    badge: "</>",
    title: "Web & App Development",
    description:
      "Custom responsive websites, enterprise portals, and high-performance Android & iOS mobile applications built with modern tech stacks.",
  },
  {
    badge: "%",
    title: "Digital Marketing",
    description:
      "Data-driven SEO, social media management, paid ad campaigns, and lead-generation funnels that turn clicks into loyal clients.",
  },
  {
    badge: "UI",
    title: "UI/UX & Graphic Designing",
    description:
      "Intuitive user interfaces, brand logos, corporate brochures, social creatives, and event collaterals that leave a lasting visual mark.",
  },
  {
    badge: "VM",
    title: "Visual Merchandising",
    description:
      "Eye-catching retail displays, exhibition booths, showroom layouts, and in-store branding designed to maximize customer engagement.",
  },
];

export default function CorporateCapabilities() {
  return (
    <>
      {/* Types of Corporate Events We Organize */}
      <section
        id="corporate-events"
        className="py-20 sm:py-24 bg-[#0a0a0a] text-[#ECE5D8] border-t border-white/10"
      >
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C8A25D] font-semibold block">
              Event Management Division
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-[#ECE5D8]">
              Types of Corporate Events We Organize
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              From high-stakes boardroom summits to vibrant festive celebrations, we craft experiences that inspire teams and impress stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {CORPORATE_EVENTS.map((item) => (
              <div
                key={item.num}
                className={`p-6 sm:p-7 rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/40 transition-colors space-y-3 ${
                  item.spanTwo ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#C8A25D]/15 border border-[#C8A25D]/30 text-[#C8A25D] font-mono text-sm font-bold">
                  {item.num}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#ECE5D8]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Brand Studio - IT & Creative Services */}
      <section
        id="it-creative-services"
        className="py-20 sm:py-24 bg-[#0d0d0d] text-[#ECE5D8] border-t border-white/10"
      >
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C8A25D] font-semibold block">
              Technology &amp; Brand Studio
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-[#ECE5D8]">
              IT &amp; Creative Services
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Future-ready digital products, performance marketing, and visual branding crafted to elevate your market presence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {IT_SERVICES.map((service) => (
              <div
                key={service.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/40 transition-colors space-y-3"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#C8A25D]/15 border border-[#C8A25D]/30 text-[#C8A25D] font-mono text-sm font-bold">
                  {service.badge}
                </span>
                <h3 className="font-heading text-lg font-semibold text-[#ECE5D8]">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
