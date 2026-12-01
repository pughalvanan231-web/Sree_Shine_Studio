import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const SOLUTIONS = [
  {
    code: "01",
    title: "Corporate Events",
    detail: "Conferences, product launches, award nights, dealer meets, outings & festive celebrations.",
    href: "/corporate-events",
    accent: "amber",
  },
  {
    code: "02",
    title: "Catering & Hospitality",
    detail: "Multi-cuisine buffets, live food counters, tea/coffee breaks, gala dinners & festive dining.",
    href: "/catering-hospitality",
    accent: "amber",
  },
  {
    code: "03",
    title: "IT & Technology",
    detail: "Websites, web & mobile applications, e-commerce platforms, enterprise portals & cloud support.",
    href: "/it-services",
    accent: "blue",
  },
  {
    code: "04",
    title: "Digital Marketing",
    detail: "SEO, social media management, Google & Meta paid ads, and B2B lead generation funnels.",
    href: "/creative-digital/digital-marketing",
    accent: "blue",
  },
  {
    code: "05",
    title: "Creative & Branding",
    detail: "UI/UX design, graphic design, corporate branding, brochures & executive presentations.",
    href: "/creative-digital/corporate-branding",
    accent: "blue",
  },
  {
    code: "06",
    title: "Visual Merchandising",
    detail: "Retail displays, exhibition stalls, window setups, signage & showroom branding.",
    href: "/visual-merchandising",
    accent: "amber",
  },
];

export default function AtoZValueSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="corp-tag-blue">Integrated Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            One Partner. Multiple Solutions.
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Connect your physical corporate experiences with scalable digital infrastructure and cohesive brand growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((item) => (
            <Link
              key={item.code}
              to={item.href}
              className="group corp-card-light p-7 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-sm font-bold ${
                    item.accent === "blue"
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "bg-[#FEF3C7] text-[#D97706]"
                  }`}
                >
                  {item.code}
                </span>
                <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                <span>Explore Division</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
