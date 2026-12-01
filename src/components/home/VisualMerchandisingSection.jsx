import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const VM_CAPABILITIES = [
  "Retail Visual Merchandising",
  "Exhibition Stall Design",
  "Window Display Design",
  "Custom Signage",
  "Showroom Presentation",
  "Point-of-Sale Displays",
];

export default function VisualMerchandisingSection() {
  return (
    <section className="py-20 sm:py-24 bg-white border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <span className="corp-tag-amber">Visual Merchandising</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                Retail Displays, Exhibition Stalls &amp; Showroom Branding
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Eye-catching retail environments, trade fair booths, showroom layouts, and signage designed to draw footfall and strengthen point-of-sale engagement.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {VM_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]"
                >
                  {cap}
                </div>
              ))}
            </div>

            <div>
              <Link
                to="/visual-merchandising"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm transition-colors"
              >
                <span>Explore Visual Merchandising</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.visualMerchandising.retailDisplay.src}
                alt={MEDIA_MANIFEST.visualMerchandising.retailDisplay.alt}
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResponsiveImage
                src={MEDIA_MANIFEST.visualMerchandising.exhibitionBooth.src}
                alt={MEDIA_MANIFEST.visualMerchandising.exhibitionBooth.alt}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
