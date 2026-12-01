import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";
import { COMPANY_PROFILE } from "../content/company";

export default function DivisionPage({ divisionSlug }) {
  const division = DIVISION_META[divisionSlug] || DIVISION_META["corporate-events"];
  const services = getServicesByDivision(divisionSlug || "corporate-events");

  return (
    <>
      <SeoMeta
        title={division.label}
        description={division.description}
        canonicalPath={division.basePath}
      />

      <div className="min-h-screen bg-white text-[#111827]">
        {/* Header */}
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              {division.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] leading-tight">
              {division.label}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {division.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/our-services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-gray-300 text-xs font-bold uppercase tracking-wider text-[#111827] hover:border-[#C8A25D] transition-colors"
              >
                <span>All Services</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Service Cards */}
        <section className="py-16 sm:py-20">
          <div className="site-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Link
                key={service.slug}
                id={service.slug}
                to={`/${service.division}/${service.slug}`}
                className="group light-card overflow-hidden flex flex-col scroll-mt-24"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <ResponsiveImage
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    objectPosition={service.heroImage.objectPosition}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[#A67C1E] font-mono text-xs font-bold shadow-xs">
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-gray-100">
                    {service.deliverables.slice(0, 2).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-gray-600">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#A67C1E]" />
                        <span className="line-clamp-1">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A67C1E]">
                    <span>View Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Regional Callout */}
        <section className="py-14 bg-[#F9FAFB] border-t border-gray-200">
          <div className="site-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <span className="text-xs uppercase tracking-wider text-[#A67C1E] font-bold">
                {COMPANY_PROFILE.divisionSubtitle}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827]">
                {COMPANY_PROFILE.regionalStrength.summary}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white rounded-md text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
