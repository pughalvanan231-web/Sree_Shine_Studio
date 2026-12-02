import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ScrollRevealSection, MagneticWrapper } from "./motion/MotionPrimitives";

export default function FlolapoManifesto() {
  return (
    <section className="py-20 sm:py-28 bg-[#0a0a0a] text-[#ECE5D8] border-t border-white/10">
      <ScrollRevealSection className="site-container text-center space-y-6">
        <p className="text-xl sm:text-2xl md:text-3xl text-[#ECE5D8] font-light leading-relaxed prose-readable mx-auto">
          Every detail—from <span className="text-[#C8A25D] font-normal">stage artistry</span> and lighting cues to warm hospitality—shapes how your guests remember the moment. We handle the complete orchestration so you can be fully present.
        </p>

        <div className="pt-2">
          <MagneticWrapper>
            <Link
              to="/events/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C8A25D] hover:bg-[#DFB873] text-black font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-full shadow-md transition-all duration-200 active:scale-95"
            >
              <span>Plan Your Celebration</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </MagneticWrapper>
        </div>
      </ScrollRevealSection>
    </section>
  );
}

