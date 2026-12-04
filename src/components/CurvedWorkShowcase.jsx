import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SpiralFunnel from "./SpiralFunnel";
import { DRIVE_GALLERY_PHOTOS } from "../content/driveGallery";

const UNIQUE_DRIVE_POOL = DRIVE_GALLERY_PHOTOS.filter((photo, idx, arr) => {
  if (/\(\d+\)|copy/i.test(photo.name)) return false;
  const base = photo.name.replace(/\.[^.]+$/, "").toLowerCase();
  return arr.findIndex((p) => p.name.replace(/\.[^.]+$/, "").toLowerCase() === base) === idx;
});

const STEP = Math.max(1, Math.floor(UNIQUE_DRIVE_POOL.length / 20));
export const PREVIOUS_WORK_PHOTOS = Array.from({ length: 20 }, (_, i) => {
  const photo = UNIQUE_DRIVE_POOL[(i * STEP) % UNIQUE_DRIVE_POOL.length];
  return {
    id: photo.id,
    src: photo.thumb,
    full: photo.full,
    alt: `Sunshine Event Showcase ${i + 1}`,
  };
});

const PILLARS = [
  { num: "#01", label: "Strategy & Planning" },
  { num: "#02", label: "Design & Stagecraft" },
  { num: "#03", label: "On-Ground Execution" },
  { num: "#04", label: "Ongoing Support" },
];

export default function CurvedWorkShowcase({ theme = "light" }) {
  const isDark = theme === "dark";
  const [activeIndex, setActiveIndex] = useState(3);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [viewMode, setViewMode] = useState("panoramic"); // "panoramic" | "spiral"
  const sectionRef = useRef(null);
  const touchStartXRef = useRef(null);
  const total = PREVIOUS_WORK_PHOTOS.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Scroll-driven animation only (no hover timer, no automatic scrolling)
  useEffect(() => {
    if (viewMode !== "panoramic" || lightboxIndex !== null) return;
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const totalSpan = vh + rect.height;
        if (totalSpan <= 0) return;
        const rawProgress = (vh - rect.top) / totalSpan;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        const nextIdx = Math.floor(clamped * (total - 1));
        setActiveIndex((curr) => (curr === nextIdx ? curr : nextIdx));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [viewMode, lightboxIndex, total]);

  // Compute wrapped signed offset (-total/2 .. +total/2) for infinite circular carousel
  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      ref={sectionRef}
      className={`py-16 sm:py-24 border-t overflow-hidden ${
        isDark
          ? "bg-[#0a0a0a] text-[#ECE5D8] border-white/10"
          : "bg-white text-[#111827] border-gray-200"
      }`}
    >
      <div className="site-container text-center space-y-4 mb-10 sm:mb-14">
        <span className={`text-xs sm:text-sm font-bold tracking-wide block ${isDark ? "text-[#C8A25D]" : "text-[#A67C1E]"}`}>
          Behind the Executions
        </span>
        <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] max-w-2xl mx-auto ${isDark ? "text-[#ECE5D8]" : "text-[#111827]"}`}>
          Curious What Else We&apos;ve Created?
        </h2>
        <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${isDark ? "text-[#9CA3AF]" : "text-gray-500"}`}>
          Explore curated snapshots from our Google Drive event showcases, stage productions, and client celebrations.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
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
          </div>
        </div>
      </div>

      {viewMode === "spiral" ? (
        <SpiralFunnel
          items={PREVIOUS_WORK_PHOTOS}
          onSelect={(idx) => setLightboxIndex(idx)}
        />
      ) : (
        <div
          className="relative w-full h-[300px] sm:h-[380px] md:h-[420px] flex items-center justify-center select-none touch-pan-y"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const delta = touchStartXRef.current - endX;
            touchStartXRef.current = null;
            if (Math.abs(delta) > 30) {
              if (delta > 0) next();
              else prev();
            }
          }}
          onWheel={(e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 10) {
              if (e.deltaX > 0) next();
              else prev();
            }
          }}
        >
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
                  transform: `translateX(${translateX}px) rotateY(${rotateY}deg) scale(${scale})`,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  opacity,
                  zIndex,
                }}
                aria-label={`View ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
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
