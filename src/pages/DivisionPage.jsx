import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";
import { COMPANY_PROFILE } from "../content/company";

export default function DivisionPage({ divisionSlug }) {
  const division = DIVISION_META[divisionSlug] || DIVISION_META["corporate-events"];
  const services = getServicesByDivision(divisionSlug || "corporate-events");
  const isTech = division.accent === "tech";

  return (
    <>
      <SeoMeta
        title={division.label}
        description={division.description}
        canonicalPath={division.basePath}
      />

      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Navy Corporate Header */}
        <section className="pt-32 sm:pt-36 pb-14 sm:pb-16 bg-[#0F172A] text-white">
          <div className="site-container">
            <div className="max-w-3xl space-y-4">
              <span
                className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1E293B] border border-[#334155] ${
                  isTech ? "text-[#60A5FA]" : "text-[#F59E0B]"
                }`}
              >
                {division.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {division.label}
              </h1>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                {division.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                    isTech
                      ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      : "bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706]"
                  }`}
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/our-services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#334155] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1E293B] transition-colors"
                >
                  <span>All Divisions</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Image-Led Service Cards */}
        <section className="py-16 sm:py-20">
          <div className="site-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <Link
                  key={service.slug}
                  id={service.slug}
                  to={`/${service.division}/${service.slug}`}
                  className="group corp-card-light overflow-hidden flex flex-col scroll-mt-24"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E2E8F0]">
                    <ResponsiveImage
                      src={service.heroImage.src}
                      alt={service.heroImage.alt}
                      objectPosition={service.heroImage.objectPosition}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-4 left-4 w-10 h-10 rounded-xl font-extrabold text-xs flex items-center justify-center shadow-sm ${
                        isTech
                          ? "bg-[#EFF6FF] text-[#2563EB]"
                          : "bg-[#FEF3C7] text-[#D97706]"
                      }`}
                    >
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h2
                        className={`text-lg font-bold text-[#0F172A] transition-colors ${
                          isTech
                            ? "group-hover:text-[#2563EB]"
                            : "group-hover:text-[#D97706]"
                        }`}
                      >
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-[#E2E8F0]">
                      {service.deliverables.slice(0, 2).map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs text-[#475569]"
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isTech ? "text-[#2563EB]" : "text-[#D97706]"
                            }`}
                          />
                          <span className="line-clamp-1">{d}</span>
                        </li>
                      ))}
                    </ul>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isTech ? "text-[#2563EB]" : "text-[#D97706]"
                      }`}
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Callout */}
        <section className="py-14 bg-[#0F172A] text-white">
          <div className="site-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <span className="corp-tag-amber-light">
                {COMPANY_PROFILE.divisionSubtitle}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {COMPANY_PROFILE.regionalStrength.summary}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706] rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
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
