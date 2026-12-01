import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import FaqSection from "../components/FaqSection";
import HomeProcessSection from "../components/home/HomeProcessSection";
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

      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* 1. Navy Editorial Header */}
        <section className="pt-32 sm:pt-40 pb-14 sm:pb-16 bg-[#0F172A] text-white">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="corp-tag-amber-light">
                  About Sunshine Corporate
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  One Partner. Integrated Execution Across Events, Hospitality &amp; Technology.
                </h1>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                  {COMPANY_PROFILE.positioning}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#334155] bg-[#1E293B]">
                  <ResponsiveImage
                    src={MEDIA_MANIFEST.businessIntro.src}
                    alt={MEDIA_MANIFEST.businessIntro.alt}
                    priority={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Five Core Divisions (White) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="corp-tag-blue">Our Capabilities</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Five Integrated Divisions Under One Roof
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {divisionsList.map((div) => {
                const isTech = div.accent === "tech";
                return (
                  <Link
                    key={div.key}
                    to={div.basePath}
                    className="group corp-card-light p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                        {div.badge}
                      </span>
                      <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {div.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {div.description}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isTech ? "text-[#2563EB]" : "text-[#D97706]"
                      }`}
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Integrated Approach (Navy) */}
        <section className="py-16 sm:py-20 bg-[#0F172A] text-white">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="corp-tag-amber-light">
                Integrated Business Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Why Partner With Us — The A-to-Z Advantage
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {COMPANY_PROFILE.aToZAdvantage.map((item, idx) => (
                <div key={item.id} className="corp-card-dark p-6 space-y-2">
                  <span className="text-xs font-bold text-[#F59E0B]">
                    ✓ 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Regional Coverage & Editable Metrics Placeholders (White) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <span className="corp-tag-blue">Regional Presence</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Serving Enterprises Across Tamil Nadu
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                {COMPANY_PROFILE.regionalStrength.summary}
              </p>
              <div className="space-y-3 pt-1">
                {COMPANY_PROFILE.regionalStrength.hubs.map((hub) => (
                  <div
                    key={hub.city}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                  >
                    <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {hub.city}
                      </h3>
                      <p className="text-xs text-[#475569]">{hub.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="corp-tag-amber">Track Record</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Verified Benchmarks (Editable)
              </h2>
              <p className="text-xs text-[#475569] leading-relaxed">
                Structured metrics slots below are ready for verified company figures in{" "}
                <code className="text-[#2563EB] font-semibold">
                  src/content/divisions.js
                </code>
                .
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {METRICS_PLACEHOLDERS.map((m) => (
                  <div
                    key={m.label}
                    className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
                  >
                    <span className="text-lg font-extrabold text-[#2563EB] block">
                      {m.value}
                    </span>
                    <span className="text-xs font-medium text-[#475569] block">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <HomeProcessSection />
        <FaqSection />

        {/* Closing CTA */}
        <section className="py-16 sm:py-20 bg-[#0F172A] text-white">
          <div className="site-container text-center max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Discuss Your Next Event or Digital Initiative?
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              Connect with our team for a tailored, single-window proposal.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706] rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2563EB] text-white hover:bg-[#1D4ED8] rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
