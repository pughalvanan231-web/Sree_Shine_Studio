import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { DIVISION_META, getServicesByDivision } from "../content/serviceCatalog";
import { COMPANY_PROFILE } from "../content/company";

export default function DivisionPage({ divisionSlug, theme = "light" }) {
  const division = DIVISION_META[divisionSlug] || DIVISION_META["corporate-events"];
  const services = getServicesByDivision(divisionSlug || "corporate-events");
  const isDark = theme === "dark";

  return (
    <>
      <SeoMeta
        title={division.label}
        description={division.description}
        canonicalPath={division.basePath}
      />

      <div className={`min-h-screen ${isDark ? "bg-[#0a0a0a] text-[#ECE5D8]" : "bg-white text-[#111827]"}`}>
        {/* Header */}
        <section
          className={`pt-28 sm:pt-32 pb-14 sm:pb-16 border-b ${
            isDark ? "bg-[#0a0a0a] border-white/10" : "bg-[#F9FAFB] border-gray-200"
          }`}
        >
          <div className="site-container max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
              {division.badge}
            </span>
            <h1 className={`text-3xl sm:text-5xl font-extrabold leading-tight ${isDark ? "text-[#ECE5D8]" : "text-[#111827]"}`}>
              {division.label}
            </h1>
            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? "text-[#9CA3AF]" : "text-gray-600"}`}>
              {division.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={isDark ? "/events/contact" : "/contact"}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                  isDark
                    ? "bg-[#C8A25D] text-black hover:bg-[#DFB873]"
                    : "bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white"
                }`}
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={isDark ? "/events" : "/it"}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-md border text-xs font-bold uppercase tracking-wider transition-colors ${
                  isDark
                    ? "border-white/20 text-[#ECE5D8] hover:border-[#C8A25D]"
                    : "border-gray-300 text-[#111827] hover:border-[#C8A25D]"
                }`}
              >
                <span>{isDark ? "Back to Events" : "Back to IT Home"}</span>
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
                className={`group overflow-hidden flex flex-col scroll-mt-24 rounded-xl border transition-all ${
                  isDark
                    ? "bg-[#121212] border-white/10 hover:border-[#C8A25D]/50"
                    : "light-card"
                }`}
              >
                <div className={`relative aspect-[16/10] overflow-hidden ${isDark ? "bg-[#151515]" : "bg-gray-100"}`}>
                  <ResponsiveImage
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    objectPosition={service.heroImage.objectPosition}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-md font-mono text-xs font-bold shadow-xs ${
                      isDark ? "bg-black/80 text-[#C8A25D] border border-[#C8A25D]/40" : "bg-white/95 text-[#A67C1E]"
                    }`}
                  >
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h2 className={`text-lg font-bold transition-colors ${isDark ? "text-[#ECE5D8] group-hover:text-[#C8A25D]" : "text-[#111827] group-hover:text-[#A67C1E]"}`}>
                      {service.title}
                    </h2>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-[#9CA3AF]" : "text-gray-600"}`}>
                      {service.summary}
                    </p>
                  </div>

                  <ul className={`space-y-1.5 pt-3 border-t ${isDark ? "border-white/10" : "border-gray-100"}`}>
                    {service.deliverables.slice(0, 2).map((d) => (
                      <li key={d} className={`flex items-start gap-2 text-xs ${isDark ? "text-[#9CA3AF]" : "text-gray-600"}`}>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#C8A25D]" />
                        <span className="line-clamp-1">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8A25D]">
                    <span>View Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Regional Callout */}
        <section className={`py-14 border-t ${isDark ? "bg-[#0d0d0d] border-white/10" : "bg-[#F9FAFB] border-gray-200"}`}>
          <div className="site-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <span className="text-xs uppercase tracking-wider text-[#C8A25D] font-bold">
                {COMPANY_PROFILE.divisionSubtitle}
              </span>
              <h2 className={`text-xl sm:text-2xl font-extrabold ${isDark ? "text-[#ECE5D8]" : "text-[#111827]"}`}>
                {COMPANY_PROFILE.regionalStrength.summary}
              </h2>
            </div>
            <Link
              to={isDark ? "/events/contact" : "/contact"}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
                isDark
                  ? "bg-[#C8A25D] text-black hover:bg-[#DFB873]"
                  : "bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white"
              }`}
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
