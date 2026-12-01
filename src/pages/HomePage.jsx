import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import HeroSlider from "../components/home/HeroSlider";
import ResponsiveImage from "../components/ResponsiveImage";
import FaqSection from "../components/FaqSection";
import { MEDIA_MANIFEST } from "../content/mediaManifest";
import { COMPANY_PROFILE } from "../content/company";
import { METRICS_PLACEHOLDERS } from "../content/divisions";

const FEATURED_SERVICES = [
  {
    title: "Corporate Events & Seminars",
    description:
      "Conferences, dealer meets, and business summits with full AV setup, LED walls, and stage production.",
    image: MEDIA_MANIFEST.corporateEvents.conferences,
    href: "/corporate-events/conferences-seminars",
  },
  {
    title: "Product Launch Events",
    description:
      "Grand product reveals with synchronized stage lighting, 3D teasers, and VIP press hosting.",
    image: MEDIA_MANIFEST.corporateEvents.productLaunches,
    href: "/corporate-events/product-launches",
  },
  {
    title: "Annual Day & Award Nights",
    description:
      "Milestone celebrations, red-carpet decor, engraved trophies, live entertainment, and gala dining.",
    image: MEDIA_MANIFEST.corporateEvents.annualDay,
    href: "/corporate-events/annual-day-award-nights",
  },
  {
    title: "Team Building & Corporate Outings",
    description:
      "Energizing offsites, curated resort retreats, travel logistics, and interactive team challenges.",
    image: MEDIA_MANIFEST.corporateEvents.teamBuilding,
    href: "/corporate-events/team-building-corporate-outings",
  },
  {
    title: "Office Festive Celebrations",
    description:
      "Thematic workplace decor, cultural programs, and festive feasts for Diwali, Pongal, and Christmas.",
    image: MEDIA_MANIFEST.corporateEvents.festive,
    href: "/corporate-events/office-festive-celebrations",
  },
  {
    title: "A-to-Z Catering & Hospitality",
    description:
      "Multi-cuisine buffets, live food counters, tea/coffee breaks, gala dinners, and festive virundhu.",
    image: MEDIA_MANIFEST.catering.buffet,
    href: "/catering-hospitality",
  },
  {
    title: "Web & Mobile App Development",
    description:
      "Fast corporate websites, Android & iOS apps, e-commerce stores, and enterprise registration portals.",
    image: MEDIA_MANIFEST.itDigital.webDevelopment,
    href: "/it-services",
  },
  {
    title: "Digital Marketing & Branding",
    description:
      "SEO, social media management, Google & Meta ads, B2B lead generation, UI/UX, and corporate branding.",
    image: MEDIA_MANIFEST.itDigital.digitalMarketing,
    href: "/creative-digital",
  },
  {
    title: "Visual Merchandising & Stalls",
    description:
      "Retail displays, window setups, trade exhibition stalls, showroom branding, and signage.",
    image: MEDIA_MANIFEST.visualMerchandising.retailDisplay,
    href: "/visual-merchandising",
  },
];

const DIGITAL_CREATIVE_CATALOGUE = [
  {
    title: "Web Development",
    description:
      "Website design, development, maintenance and business websites.",
    image: MEDIA_MANIFEST.itDigital.webDevelopment,
    href: "/it-services/web-development",
  },
  {
    title: "App Development",
    description:
      "Mobile app development and digital application solutions.",
    image: MEDIA_MANIFEST.itDigital.mobileApps,
    href: "/it-services/mobile-app-development",
  },
  {
    title: "UI/UX Design",
    description:
      "User interface design, user experience research and digital product design.",
    image: MEDIA_MANIFEST.itDigital.uiUxDesign,
    href: "/creative-digital/ui-ux-design",
  },
  {
    title: "Graphic Design",
    description:
      "Branding, creative design, marketing creatives and visual communication.",
    image: MEDIA_MANIFEST.itDigital.graphicBranding,
    href: "/creative-digital/graphic-design",
  },
  {
    title: "Digital Marketing",
    description:
      "Social media marketing, digital campaigns, advertising and online brand promotion.",
    image: MEDIA_MANIFEST.itDigital.digitalMarketing,
    href: "/creative-digital/digital-marketing",
  },
  {
    title: "Video Production",
    description:
      "Video editing, promotional videos, reels and brand storytelling.",
    image: MEDIA_MANIFEST.itDigital.videoProduction,
    href: "/creative-digital/video-production",
  },
  {
    title: "Visual Merchandising",
    description:
      "Retail displays, product presentation, storefront styling and visual experiences.",
    image: MEDIA_MANIFEST.visualMerchandising.retailDisplay,
    href: "/visual-merchandising",
  },
  {
    title: "Product Photography",
    description:
      "Professional product shoots, catalogue photography and e-commerce visuals.",
    image: MEDIA_MANIFEST.itDigital.productPhotography,
    href: "/creative-digital/product-photography",
  },
  {
    title: "HR Services – Recruitment Only",
    description:
      "Candidate sourcing, recruitment, talent acquisition and hiring support for businesses.",
    image: MEDIA_MANIFEST.itDigital.hrRecruitment,
    href: "/creative-digital/hr-recruitment",
  },
];

const FIVE_STEP_PROCESS = [
  {
    step: "01",
    title: "Consultation – Understanding Your Vision",
    detail:
      "Align on your event scale, catering preferences, or digital & branding objectives.",
  },
  {
    step: "02",
    title: "Concept & Design – Bringing Ideas to Life",
    detail:
      "Craft stage scenography, multi-cuisine menus, UI/UX wireframes, and brand collaterals.",
  },
  {
    step: "03",
    title: "Planning & Coordination – Organizing Every Detail",
    detail:
      "Lock venues, AV riders, registration portals, timelines, and vendor schedules.",
  },
  {
    step: "04",
    title: "Execution – Delivering a Flawless Experience",
    detail:
      "On-ground stage, hospitality, catering, and full-stack digital engineering.",
  },
  {
    step: "05",
    title: "Post-Event Support – Ensuring Lasting Growth",
    detail:
      "Cloud maintenance, highlight media, and post-event digital lead conversion.",
  },
];

export default function HomePage() {
  return (
    <>
      <SeoMeta
        title="Sunshine Corporate | IT Services & Event Management"
        description={COMPANY_PROFILE.positioning}
        canonicalPath="/home"
      />

      {/* 1. Full-Width Hero Image Slider (matching bambooevents.co.in) */}
      <HeroSlider />

      {/* 2. Main H1 Intro + Image-Led Service Cards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#111827] leading-tight">
              Corporate Event Management, Catering &amp; IT Solutions in Coimbatore
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {COMPANY_PROFILE.positioning}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((svc) => (
              <Link
                key={svc.title}
                to={svc.href}
                className="group light-card overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <ResponsiveImage
                    src={svc.image.src}
                    alt={svc.image.alt}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h2 className="text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                      {svc.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A67C1E]">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 Digital & Creative Services Catalogue (9 Services) */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB] border-t border-gray-200">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Digital &amp; Creative Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Complete Digital, Creative &amp; Talent Solutions
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              A professional service catalogue tailored for modern businesses—from software engineering and visual media to recruitment support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIGITAL_CREATIVE_CATALOGUE.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="group light-card overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <ResponsiveImage
                    src={item.image.src}
                    alt={item.image.alt}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A67C1E]">
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Company Positioning + Editable Benchmarks */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB] border-y border-gray-200">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              One-Stop Corporate &amp; Tech Partner
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Integrated Event Production, Hospitality &amp; Digital Engineering
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {COMPANY_PROFILE.regionalStrength.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {METRICS_PLACEHOLDERS.map((m) => (
              <div
                key={m.label}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center space-y-1"
              >
                <span className="text-xl sm:text-2xl font-extrabold text-[#A67C1E] block">
                  {m.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-600 block">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Step-by-Step 5-Stage Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Step-by-Step Execution for Every Corporate Program
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {FIVE_STEP_PROCESS.map((item) => (
              <div key={item.step} className="light-card p-6 space-y-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#111827] text-[#C8A25D] text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Sunshine (A-to-Z Advantage) */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB] border-t border-gray-200">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              The A-to-Z Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              What Makes Sunshine Your Integrated Corporate Partner?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {COMPANY_PROFILE.aToZAdvantage.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-xl p-6 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#A67C1E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Accordion FAQ */}
      <FaqSection />

      {/* 7. Closing Enquiry Banner */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="site-container text-center max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Planning a Corporate Event, Catering Program, or Digital Launch?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Reach out to our team for a single-window proposal tailored to your dates, guest count, and scope.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/our-services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-gray-300 text-[#111827] hover:border-[#C8A25D] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Explore All Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
