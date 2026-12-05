import { Link } from "react-router-dom";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import FoundersSection from "../components/FoundersSection";
import { COMPANY_PROFILE } from "../content/company";
import { DIVISION_META } from "../content/serviceCatalog";
import { METRICS_PLACEHOLDERS } from "../content/divisions";
import { MEDIA_MANIFEST } from "../content/mediaManifest";

export default function AboutPage() {
  const divisionsList = Object.values(DIVISION_META);

  return (
    <>
      <SeoMeta
        title="About Us"
        description={COMPANY_PROFILE.positioning}
        canonicalPath="/about"
      />

      <div className="min-h-screen bg-white text-[#111827]">
        {/* Header */}
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                About Us
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] leading-tight">
                One Partner Across Corporate Events, Catering &amp; Technology
              </h1>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {COMPANY_PROFILE.positioning}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200">
                <ResponsiveImage
                  src={MEDIA_MANIFEST.businessIntro.src}
                  alt={MEDIA_MANIFEST.businessIntro.alt}
                  priority={true}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Five Divisions */}
        <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Our Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Five Integrated Divisions Under One Roof
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {divisionsList.map((div) => (
                <Link
                  key={div.key}
                  to={div.basePath}
                  className="group light-card p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#A67C1E] font-bold block">
                      {div.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                      {div.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {div.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A67C1E]">
                    <span>Explore Division</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* A-to-Z Advantage & Regional Hubs */}
        <section className="py-16 sm:py-20 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Why Sunshine
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                The A-to-Z Advantage
              </h2>
              <div className="space-y-3 pt-1">
                {COMPANY_PROFILE.aToZAdvantage.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-white border border-gray-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#A67C1E] shrink-0 mt-1" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Service Regions &amp; Benchmarks
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Serving Coimbatore, Tiruppur, Erode, Tamil Nadu &amp; All Over India
              </h2>
              <div className="space-y-2.5">
                {COMPANY_PROFILE.regionalStrength.hubs.map((hub) => (
                  <div
                    key={hub.city}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-200"
                  >
                    <MapPin className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">{hub.city}</h3>
                      <p className="text-xs text-gray-600">{hub.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {METRICS_PLACEHOLDERS.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-white border border-gray-200"
                  >
                    <span className="text-base font-extrabold text-[#A67C1E] block">
                      {m.value}
                    </span>
                    <span className="text-xs text-gray-600">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FoundersSection />

        <section className="py-14 bg-white border-t border-gray-200 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Ready to Plan Your Next Event or Digital Project?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
