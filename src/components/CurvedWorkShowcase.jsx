import { useState, useEffect, useCallback } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import SpiralFunnel from "./SpiralFunnel";
import BurnCarousel from "./burn-carousel/BurnCarousel";

export const PREVIOUS_WORK_PHOTOS = [
  "WhatsApp Image 2026-12-02 at 12.37.06 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.06 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.07 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.07 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.07 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.08 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.08 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.09 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.09 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.09 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.10 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.10 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.10 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.31 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.31 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.31 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.33 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.33 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.34 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.34 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.34 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.35 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.35 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.35 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.36 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.37.36 PM (1).jpeg",
].map((file, idx) => ({
  id: idx + 1,
  src: encodeURI(`/reference image/${file}`),
  alt: `Sunshine Previous Work Showcase ${idx + 1}`,
}));

const PILLARS = [
  { num: "#01", label: "Strategy & Planning" },
  { num: "#02", label: "Design & Stagecraft" },
  { num: "#03", label: "On-Ground Execution" },
  { num: "#04", label: "Ongoing Support" },
];

export default function CurvedWorkShowcase({ theme = "light" }) {
  const isDark = theme === "dark";
  const [activeIndex, setActiveIndex] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [viewMode, setViewMode] = useState("panoramic"); // "panoramic" | "spiral"
  const total = PREVIOUS_WORK_PHOTOS.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth auto-advance when not paused or viewing lightbox
  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(next, 2600);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, next]);

  // Compute wrapped signed offset (-total/2 .. +total/2) for infinite circular carousel
  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      className={`py-16 sm:py-24 border-t overflow-hidden ${
        isDark
          ? "bg-[#0a0a0a] text-[#ECE5D8] border-white/10"
          : "bg-white text-[#111827] border-gray-200"
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="site-container text-center space-y-4 mb-10 sm:mb-14">
        <span className={`text-xs sm:text-sm font-bold tracking-wide block ${isDark ? "text-[#C8A25D]" : "text-[#A67C1E]"}`}>
          Behind the Executions
        </span>
        <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-2xl mx-auto ${isDark ? "text-[#ECE5D8]" : "text-[#111827]"}`}>
          Curious What Else We&apos;ve Created?
        </h2>
        <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${isDark ? "text-[#9CA3AF]" : "text-gray-500"}`}>
          Explore 26 real snapshots from our previous event setups, stage productions, and client celebrations.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setLightboxIndex(activeIndex)}
            className={`inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full border shadow-sm hover:border-[#C8A25D] text-xs font-bold transition-all cursor-pointer ${
              isDark
                ? "bg-[#121212] border-white/15 text-[#ECE5D8]"
                : "bg-white border-gray-200 text-[#111827]"
            }`}
          >
            <span>View Full Gallery ({total})</span>
            <span className="w-7 h-7 rounded-full bg-[#C8A25D] text-black flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <div
            className={`inline-flex items-center p-1 rounded-full border ${
              isDark
                ? "bg-[#121212] border-white/15"
                : "bg-[#F9FAFB] border-gray-200"
            }`}
            role="tablist"
            aria-label="Gallery view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "panoramic"}
              onClick={() => setViewMode("panoramic")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "panoramic"
                  ? isDark
                    ? "bg-[#C8A25D] text-black"
                    : "bg-[#111827] text-white"
                  : isDark
                  ? "text-[#9CA3AF] hover:text-white"
                  : "text-gray-600 hover:text-[#111827]"
              }`}
            >
              Panoramic Fan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "spiral"}
              onClick={() => setViewMode("spiral")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "spiral"
                  ? isDark
                    ? "bg-[#C8A25D] text-black"
                    : "bg-[#111827] text-white"
                  : isDark
                  ? "text-[#9CA3AF] hover:text-white"
                  : "text-gray-600 hover:text-[#111827]"
              }`}
            >
              Spiral Funnel
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "burn"}
              onClick={() => setViewMode("burn")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "burn"
                  ? isDark
                    ? "bg-[#C8A25D] text-black"
                    : "bg-[#111827] text-white"
                  : isDark
                  ? "text-[#9CA3AF] hover:text-white"
                  : "text-gray-600 hover:text-[#111827]"
              }`}
            >
              Burn Carousel
            </button>
          </div>
        </div>
      </div>

      {viewMode === "burn" ? (
        <div className="site-container max-w-4xl">
          <BurnCarousel images={PREVIOUS_WORK_PHOTOS} showIndicators={false} />
        </div>
      ) : viewMode === "spiral" ? (
        <SpiralFunnel
          items={PREVIOUS_WORK_PHOTOS}
          onSelect={(idx) => setLightboxIndex(idx)}
        />
      ) : (
        <div className="relative w-full h-[300px] sm:h-[380px] md:h-[420px] flex items-center justify-center select-none">
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {PREVIOUS_WORK_PHOTOS.map((photo, index) => {
            const offset = getOffset(index);
            const absOffset = Math.abs(offset);

            // Only render visible cards within [-4, +4] for crisp 60fps performance
            if (absOffset > 4) return null;

            // Concave cylindrical curve: center cards sit deeper/smaller, outer cards flare taller & angle inward
            const translateX = offset * 175;
            const rotateY = -offset * 14;
            const scale = 0.78 + absOffset * 0.085;
            const translateZ = absOffset * 34 - 90;
            const opacity = absOffset === 4 ? 0.45 : 1;
            const zIndex = 10 + absOffset;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  if (offset === 0) {
                    setLightboxIndex(index);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                onDoubleClick={() => setLightboxIndex(index)}
                className="group absolute w-[160px] sm:w-[200px] md:w-[225px] h-[230px] sm:h-[290px] md:h-[330px] rounded-2xl overflow-hidden bg-gray-100 shadow-xl border border-black/10 transition-all duration-500 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25D]"
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                aria-label={`View ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-xs text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {photo.id} / {total}
                </span>
              </button>
            );
          })}
        </div>

        {/* Left / Right Carousel Controls */}
        <button
          type="button"
          onClick={prev}
          className="absolute left-3 sm:left-8 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-[#C8A25D] text-[#111827] hover:text-black border border-gray-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Previous showcase photo"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 sm:right-8 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-[#C8A25D] text-[#111827] hover:text-black border border-gray-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Next showcase photo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        </div>
      )}

      {/* 4 Numbered Pillars Footer (Matching Reference) */}
      <div className="site-container max-w-3xl mt-10 sm:mt-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {PILLARS.map((item) => (
            <div key={item.num} className="space-y-1">
              <span className={`text-xs font-extrabold block ${isDark ? "text-[#C8A25D]" : "text-[#A67C1E]"}`}>
                {item.num}
              </span>
              <span className={`text-xs sm:text-sm font-medium block ${isDark ? "text-[#9CA3AF]" : "text-gray-700"}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Previous Work Photo Viewer"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors cursor-pointer"
            aria-label="Close photo viewer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((p) => (p - 1 + total) % total);
            }}
            className="absolute left-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <img
              src={PREVIOUS_WORK_PHOTOS[lightboxIndex].src}
              alt={PREVIOUS_WORK_PHOTOS[lightboxIndex].alt}
              className="max-h-[82vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            />
            <span className="text-xs font-medium text-white/80">
              {lightboxIndex + 1} / {total}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((p) => (p + 1) % total);
            }}
            className="absolute right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
