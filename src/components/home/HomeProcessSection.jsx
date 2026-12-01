const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand Your Business",
    detail: "Align on your brand goals, target audience, event scale, or technical requirements.",
  },
  {
    step: "02",
    title: "Plan Your Solution",
    detail: "Define timelines, budgets, venue/catering logistics, and digital architecture roadmaps.",
  },
  {
    step: "03",
    title: "Design and Develop",
    detail: "Craft stage scenography, multi-cuisine menus, UI/UX systems, and software builds.",
  },
  {
    step: "04",
    title: "Execute and Deliver",
    detail: "Deliver seamless on-ground event production, hospitality, and live digital launches.",
  },
  {
    step: "05",
    title: "Support and Grow",
    detail: "Provide ongoing cloud maintenance, post-event digital marketing, and brand growth.",
  },
];

export default function HomeProcessSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="corp-tag-blue">How We Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Our Five-Step Process
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Clear governance from initial discovery through live execution and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="corp-card-light p-6 space-y-3"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#2563EB] text-white text-xs font-extrabold">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
