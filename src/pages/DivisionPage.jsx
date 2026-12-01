import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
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

      <div className="bg-[#0a0a0a] text-[#ECE5D8] min-h-screen">
        <section className="pt-32 sm:pt-36 pb-14 sm:pb-16 border-b border-white/10">
          <div className="site-container">
            <div className="max-w-3xl space-y-4">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C8A25D] font-semibold block">
                {division.badge}
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#ECE5D8] leading-tight">
                {division.label}
              </h1>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
                {division.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8A25D] text-black hover:bg-[#DFB873] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Request a Proposal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/our-services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-xs font-medium uppercase tracking-wider text-[#ECE5D8] hover:border-[#C8A25D]/50 transition-colors"
                >
                  <span>All Divisions</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="site-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <Link
                  key={service.slug}
                  id={service.slug}
                  to={`/${service.division}/${service.slug}`}
                  className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/40 transition-colors overflow-hidden flex flex-col scroll-mt-24"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#151515]">
                    <ResponsiveImage
                      src={service.heroImage.src}
                      alt={service.heroImage.alt}
                      objectPosition={service.heroImage.objectPosition}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/80 border border-[#C8A25D]/40 text-[#C8A25D] font-mono text-xs font-semibold">
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h2 className="font-heading text-lg sm:text-xl font-semibold text-[#ECE5D8] group-hover:text-[#C8A25D] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-white/5">
                      {service.deliverables.slice(0, 2).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-[#9CA3AF]">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#C8A25D]" />
                          <span className="line-clamp-1">{d}</span>
                        </li>
                      ))}
                    </ul>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A25D]">
                      <span>View Service Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 border-t border-white/10 bg-[#0d0d0d]">
          <div className="site-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8A25D] font-semibold">
                {COMPANY_PROFILE.divisionSubtitle}
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#ECE5D8]">
                {COMPANY_PROFILE.regionalStrength.summary}
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A25D] text-black hover:bg-[#DFB873] rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Get a Proposal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
