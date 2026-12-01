import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";

export default function ServicesPage() {
  const divisions = Object.entries(DIVISION_META);

  return (
    <>
      <SeoMeta
        title="Our Services"
        description="Explore Sunshine Corporate's 5 integrated divisions: Corporate Events, Catering & Hospitality, IT Services, Digital & Creative, and Visual Merchandising."
        canonicalPath="/our-services"
      />

      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Header */}
        <section className="pt-32 sm:pt-36 pb-14 sm:pb-16 bg-[#0F172A] text-white">
          <div className="site-container max-w-3xl space-y-4">
            <span className="corp-tag-amber-light">A-to-Z Capabilities</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Integrated Corporate &amp; Technology Services
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Every division works together under one roof—eliminating multi-vendor coordination across events, catering, software, digital marketing, and retail displays.
            </p>
          </div>
        </section>

        {/* All 5 Divisions & Their Individual Services */}
        <section className="py-16 sm:py-20 space-y-16">
          <div className="site-container space-y-16">
            {divisions.map(([slug, meta]) => {
              const items = getServicesByDivision(slug);
              const isTech = meta.accent === "tech";
              return (
                <div key={slug} className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                    <div className="space-y-1.5">
                      <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                        {meta.badge}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                        {meta.label}
                      </h2>
                      <p className="text-sm text-[#475569] max-w-2xl">
                        {meta.description}
                      </p>
                    </div>
                    <Link
                      to={meta.basePath}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider shrink-0 ${
                        isTech ? "text-[#2563EB]" : "text-[#D97706]"
                      }`}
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
                        className="group corp-card-light overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#E2E8F0]">
                          <ResponsiveImage
                            src={svc.heroImage.src}
                            alt={svc.heroImage.alt}
                            className="group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                          <div className="space-y-1.5">
                            <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                              {svc.title}
                            </h3>
                            <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                              {svc.summary}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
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
