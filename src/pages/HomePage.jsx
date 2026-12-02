import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import HeroSlider from "../components/home/HeroSlider";
import ResponsiveImage from "../components/ResponsiveImage";
import FaqSection from "../components/FaqSection";
import {
  StaggerGrid,
  StaggerCard,
  ImageMaskReveal,
  MagneticWrapper,
} from "../components/motion/MotionPrimitives";
import { MEDIA_MANIFEST } from "../content/mediaManifest";
import { COMPANY_PROFILE } from "../content/company";
import { METRICS_PLACEHOLDERS } from "../content/divisions";

const IT_DIGITAL_SERVICES = [
  {
    title: "Web Development",
    description:
      "Website design, development, responsive websites, business websites, web applications and custom web solutions.",
    image: MEDIA_MANIFEST.itDigital.webDevelopment,
    href: "/it-services/web-development",
  },
  {
    title: "App Development",
    description:
      "Mobile applications, cross-platform applications and custom app solutions.",
    image: MEDIA_MANIFEST.itDigital.mobileApps,
    href: "/it-services/mobile-app-development",
  },
  {
    title: "UI/UX Design",
    description:
      "User interface design, user experience design, wireframing, prototyping and interactive product design.",
    image: MEDIA_MANIFEST.itDigital.uiUxDesign,
    href: "/creative-digital/ui-ux-design",
  },
  {
    title: "Graphic Design",
    description:
      "Brand identity, logo design, branding materials, social media creatives, posters and marketing designs.",
    image: MEDIA_MANIFEST.itDigital.graphicBranding,
    href: "/creative-digital/graphic-design",
  },
  {
    title: "Digital Marketing",
    description:
      "Social media marketing, digital advertising, SEO, online brand promotion and marketing campaigns.",
    image: MEDIA_MANIFEST.itDigital.digitalMarketing,
    href: "/creative-digital/digital-marketing",
  },
  {
    title: "Video Production & Editing",
    description:
      "Promotional videos, corporate videos, reels, video editing, motion graphics and creative video content.",
    image: MEDIA_MANIFEST.itDigital.videoProduction,
    href: "/creative-digital/video-production",
  },
  {
    title: "Visual Merchandising",
    description:
      "Creative visual displays, product presentation, retail visual concepts and brand experiences.",
    image: MEDIA_MANIFEST.visualMerchandising.retailDisplay,
    href: "/visual-merchandising",
  },
  {
    title: "Product Photography",
    description:
      "Professional product photography, commercial shoots, product presentation and image editing.",
    image: MEDIA_MANIFEST.itDigital.productPhotography,
    href: "/creative-digital/product-photography",
  },
  {
    title: "HR & Recruitment Services",
    description:
      "Talent acquisition, candidate sourcing, resume screening, candidate shortlisting, interview coordination, recruitment support and hiring assistance only.",
    image: MEDIA_MANIFEST.itDigital.hrRecruitment,
    href: "/creative-digital/hr-recruitment",
  },
];

const IT_PROCESS = [
  {
    step: "01",
    title: "Discovery & Technical Audit",
    detail: "Align on business workflows, user goals, and platform requirements.",
  },
  {
    step: "02",
    title: "Architecture & UI/UX Design",
    detail: "Design wireframes, component systems, and scalable data models.",
  },
  {
    step: "03",
    title: "Full-Stack Development",
    detail: "Build responsive web, mobile, and e-commerce applications.",
  },
  {
    step: "04",
    title: "QA Testing & Deployment",
    detail: "Verify performance, accessibility, SEO, and production security.",
  },
  {
    step: "05",
    title: "Maintenance & Growth",
    detail: "Provide cloud support, SEO, paid campaigns, and ongoing scaling.",
  },
];

const IT_ADVANTAGES = [
  {
    title: "Custom-Engineered Solutions",
    detail: "Responsive websites, mobile apps, and enterprise portals built for reliability and speed.",
  },
  {
    title: "Unified Digital & Creative Team",
    detail: "Software engineering, UI/UX design, video production, and digital marketing under one roof.",
  },
  {
    title: "Performance & SEO Readiness",
    detail: "Clean semantic architecture, fast Core Web Vitals, and conversion-focused user flows.",
  },
  {
    title: "Dedicated Talent & Support",
    detail: "Ongoing cloud maintenance alongside specialized recruitment-only hiring support.",
  },
];

export default function HomePage() {
  return (
    <>
      <SeoMeta
        title="IT, Digital & Creative Services | Sunshine Corporate"
        description="Web development, app development, UI/UX design, graphic design, digital marketing, video production, visual merchandising, product photography, and HR recruitment."
        canonicalPath="/it"
      />

      {/* 1. IT & Digital Hero Slider */}
      <HeroSlider />

      {/* 2. Main H1 + 9 Digital & Creative Services */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#111827] leading-tight">
              Corporate IT, Digital &amp; Creative Services
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Stop coordinating disconnected vendors. Get reliable web &amp; app engineering, UI/UX design, performance marketing, commercial visuals, and recruitment support under one accountable team.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {IT_DIGITAL_SERVICES.map((svc) => (
              <StaggerCard key={svc.title} className="flex">
                <Link
                  to={svc.href}
                  className="group light-card overflow-hidden flex flex-col w-full"
                >
                  <ImageMaskReveal className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <ResponsiveImage
                      src={svc.image.src}
                      alt={svc.image.alt}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </ImageMaskReveal>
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
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Regional & Editable Benchmarks */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB] border-y border-gray-200">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Technology &amp; Brand Partner
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Full-Stack Digital Engineering &amp; Creative Execution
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

      {/* 4. 5-Step Engineering & Delivery Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Step-by-Step Digital Delivery Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {IT_PROCESS.map((item) => (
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

      {/* 5. Why Choose Sunshine IT */}
      <section className="py-16 sm:py-20 bg-[#F9FAFB] border-t border-gray-200">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Why Sunshine IT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Built for Modern Digital Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {IT_ADVANTAGES.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-6 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#A67C1E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ (IT & Digital Only) */}
      <FaqSection
        mode="it"
        title="Answers About Our IT, Digital & Creative Services"
      />

      {/* 7. Closing Enquiry Banner */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="site-container text-center max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Ready to Scale Your Digital Presence?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Tell us what you&apos;re building. Receive a clear technical scope, timeline, and proposal within 1 business day — zero obligation.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <MagneticWrapper>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticWrapper>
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
