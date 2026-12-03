import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";
import {
  PARENT_COMPANY,
  PARENT_SELECTED_WORKS,
  PARENT_WORK_CATEGORIES,
} from "../content/parentWork";

const IT_DIVISION_KEYS = ["creative-digital", "it-services", "visual-merchandising"];
const PRIORITY_SERVICE_ORDER = [
  "video-production",
  "digital-marketing",
  "ui-ux-design",
  "graphic-design",
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All Works");
  const divisions = IT_DIVISION_KEYS.map((key) => [key, DIVISION_META[key]]).filter(
    ([, meta]) => Boolean(meta)
  );
  const filteredWorks =
    activeCategory === "All Works"
      ? PARENT_SELECTED_WORKS
      : PARENT_SELECTED_WORKS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoMeta
        title="What We Do — IT & Digital Services"
        description="Explore Sunshine IT Services: web & mobile app engineering, cloud portals, SEO, digital marketing, branding, and visual merchandising."
        canonicalPath="/our-services"
      />

      <div className="min-h-screen bg-white text-[#111827]">
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              What We Do
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827]">
              Our IT, Digital &amp; Creative Services
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Specialized technology, digital marketing, and visual merchandising divisions working together under one roof—from custom web and app engineering to brand growth.
            </p>
            <div className="pt-2">
              <a
                href={PARENT_COMPANY.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Visit Parent Website · {PARENT_COMPANY.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="site-container space-y-16">
            {divisions.map(([slug, meta]) => {
              const rawItems = getServicesByDivision(slug);
              const items = [...rawItems].sort((a, b) => {
                const ia = PRIORITY_SERVICE_ORDER.indexOf(a.slug);
                const ib = PRIORITY_SERVICE_ORDER.indexOf(b.slug);
                if (ia === -1 && ib === -1) return 0;
                if (ia === -1) return 1;
                if (ib === -1) return -1;
                return ia - ib;
              });
              return (
                <div key={slug} className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-gray-200">
                    <div className="space-y-1.5">
                      <span className="text-xs uppercase tracking-wider text-[#A67C1E] font-bold block">
                        {meta.badge}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                        {meta.label}
                      </h2>
                      <p className="text-sm text-gray-600 max-w-2xl">
                        {meta.description}
                      </p>
                    </div>
                    <Link
                      to={meta.basePath}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A67C1E] shrink-0"
                    >
                      <span>Division Overview</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/${svc.division}/${svc.slug}`}
                        className="group light-card overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                          <ResponsiveImage
                            src={svc.heroImage.src}
                            alt={svc.heroImage.alt}
                            className="group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-2.5">
                          <div className="space-y-1">
                            <h3 className="text-base font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                              {svc.title}
                            </h3>
                            <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                              {svc.summary}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A67C1E]">
                            <span>View Service</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Parent Company Portfolio & Selected Works (EngineX Solutions) */}
        <section className="py-16 sm:py-20 bg-[#F9FAFB] border-t border-gray-200">
          <div className="site-container space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-gray-200">
              <div className="space-y-1.5">
                <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                  Parent Studio Portfolio · {PARENT_COMPANY.name}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                  Featured Projects &amp; Selected Works
                </h2>
                <p className="text-sm text-gray-600 max-w-2xl">
                  High-performance software systems, generative AI platforms, custom web engineering, and creative 3D experiences built by our parent studio.
                </p>
              </div>
              <a
                href={PARENT_COMPANY.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C8A25D] text-xs font-bold uppercase tracking-wider text-[#A67C1E] hover:bg-[#C8A25D] hover:text-black transition-colors shrink-0"
              >
                <span>Visit EngineX Solutions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {PARENT_WORK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                      isActive
                        ? "bg-[#111827] text-white border-[#111827]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-[#C8A25D]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorks.map((work) => (
                <a
                  key={work.id}
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group light-card overflow-hidden flex flex-col bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[#A67C1E] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      {work.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                        {work.badge}
                      </span>
                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                        {work.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                        {work.summary}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-gray-500 line-clamp-1">
                        {work.tags}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#A67C1E] shrink-0" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
