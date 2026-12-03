import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";

const IT_DIVISION_KEYS = ["creative-digital", "it-services", "visual-merchandising"];
const PRIORITY_SERVICE_ORDER = [
  "video-production",
  "digital-marketing",
  "ui-ux-design",
  "graphic-design",
];

export default function ServicesPage() {
  const divisions = IT_DIVISION_KEYS.map((key) => [key, DIVISION_META[key]]).filter(
    ([, meta]) => Boolean(meta)
  );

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
      </div>
    </>
  );
}
