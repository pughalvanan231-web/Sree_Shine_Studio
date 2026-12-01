const WHY_PILLARS = [
  {
    code: "01",
    title: "One Integrated Partner",
    detail: "Corporate events, catering & hospitality, IT development, digital marketing, and visual merchandising under one roof.",
  },
  {
    code: "02",
    title: "Reduced Multi-Vendor Coordination",
    detail: "Eliminate fragmented handoffs between separate event planners, caterers, web agencies, and ad vendors.",
  },
  {
    code: "03",
    title: "End-to-End Event Execution",
    detail: "Venue coordination, stage fabrication, HD LED walls, AV production, and hygienic multi-cuisine catering.",
  },
  {
    code: "04",
    title: "Integrated Digital Support",
    detail: "Custom registration websites, QR check-in systems, teaser campaigns, and post-event digital lead follow-up.",
  },
  {
    code: "05",
    title: "Creative & Technical Expertise",
    detail: "UI/UX designers, software engineers, brand strategists, and event producers collaborating on one brief.",
  },
  {
    code: "06",
    title: "Regional Service Coverage",
    detail: "Serving businesses, industries, and institutions across Coimbatore, Tiruppur, Erode, and Tamil Nadu.",
  },
];

export default function WhyShineSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#0F172A] text-white">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="corp-tag-amber-light">The A-to-Z Advantage</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Why Sunshine?
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Built to give enterprises a single, reliable partner across physical experiences and digital growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_PILLARS.map((item) => (
            <div
              key={item.code}
              className="corp-card-dark p-6 sm:p-7 space-y-3"
            >
              <span className="inline-block text-xs font-bold text-[#F59E0B]">
                ✓ {item.code}
              </span>
              <h3 className="text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
