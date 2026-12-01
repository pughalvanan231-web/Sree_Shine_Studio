import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

export default function BusinessIntroSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white text-[#0F172A]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Company Intro & Highlights */}
          <div className="lg:col-span-7 space-y-5">
            <span className="corp-tag-blue">Who We Are</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-[#0F172A]">
              One Partner. Two Core Strengths. Endless Brand Growth.
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              At <strong className="text-[#0F172A]">Sunshine Corporate IT Services and Event Management</strong>, we bridge the gap between cutting-edge digital transformation and real-world human connection. Modern enterprises need cohesive brand storytelling across every screen and every stage.
            </p>
            <p className="text-base text-[#475569] leading-relaxed">
              Whether we are architecting a custom mobile application, curating multi-cuisine corporate hospitality, revamping retail visual merchandising, or orchestrating a large-scale annual summit, our specialists bring precision, creativity, and reliability to every detail.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Turnkey Event &amp; Catering Execution
                </h3>
                <p className="text-xs sm:text-sm text-[#475569]">
                  From stage design and AV production to guest hospitality and dining, handled end-to-end.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Digital-First Technology &amp; Branding
                </h3>
                <p className="text-xs sm:text-sm text-[#475569]">
                  Scalable web/mobile apps, performance marketing, and visual merchandising built for ROI.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Navy Why-Card + Photo (matching reference HTML) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.businessIntro.src}
                alt={MEDIA_MANIFEST.businessIntro.alt}
              />
            </div>

            <div className="bg-[#0F172A] text-white p-7 sm:p-8 rounded-2xl shadow-lg space-y-5">
              <h3 className="text-xl font-bold text-white">
                Why Enterprises Choose Sunshine
              </h3>
              <ul className="space-y-4">
                <li className="pl-6 relative">
                  <span className="absolute left-0 top-0 text-[#F59E0B] font-extrabold">
                    ✓
                  </span>
                  <strong className="block text-sm font-bold text-white">
                    Unified Brand Consistency
                  </strong>
                  <span className="text-xs text-[#94A3B8]">
                    Your event graphics, digital campaigns, and web portals share one cohesive identity.
                  </span>
                </li>
                <li className="pl-6 relative">
                  <span className="absolute left-0 top-0 text-[#F59E0B] font-extrabold">
                    ✓
                  </span>
                  <strong className="block text-sm font-bold text-white">
                    Tech-Enabled Corporate Events
                  </strong>
                  <span className="text-xs text-[#94A3B8]">
                    Custom registration portals, QR check-ins, and live interactive screens built in-house.
                  </span>
                </li>
                <li className="pl-6 relative">
                  <span className="absolute left-0 top-0 text-[#F59E0B] font-extrabold">
                    ✓
                  </span>
                  <strong className="block text-sm font-bold text-white">
                    Single-Window Accountability
                  </strong>
                  <span className="text-xs text-[#94A3B8]">
                    Dedicated coordination across events, catering, IT, and marketing.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
