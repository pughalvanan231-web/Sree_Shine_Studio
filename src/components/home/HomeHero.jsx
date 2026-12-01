import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

export default function HomeHero() {
  return (
    <section
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 text-white overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at top right, rgba(37, 99, 235, 0.18), transparent 45%), radial-gradient(circle at bottom left, rgba(245, 158, 11, 0.16), transparent 45%), #0F172A",
      }}
    >
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Corporate Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E293B] border border-[#334155] text-[#F59E0B] text-xs font-bold uppercase tracking-wider">
              Where Digital Innovation Meets Unforgettable Experiences
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.15] tracking-tight text-white">
              Empowering Brands Through{" "}
              <span className="text-[#60A5FA]">Smart Technology</span> &amp;{" "}
              <span className="text-[#F59E0B]">Iconic Events</span>
            </h1>

            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              Sunshine Corporate IT Services and Event Management is your single-window partner for corporate event management, curated catering &amp; hospitality, IT development, creative branding, digital marketing, and visual merchandising.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#090D16] font-bold text-sm transition-all hover:-translate-y-0.5"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/our-services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm transition-all hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Corporate Event Production Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#334155] shadow-2xl bg-[#1E293B]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.hero.src}
                alt={MEDIA_MANIFEST.hero.alt}
                objectPosition={MEDIA_MANIFEST.hero.objectPosition}
                priority={true}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="font-semibold text-[#F59E0B]">
                  A-to-Z Corporate Partner
                </span>
                <span className="text-[#CBD5E1]">
                  Coimbatore · Tiruppur · Erode
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
