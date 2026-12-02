import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SpiralFunnel({ items = [], onSelect }) {
  const [rotationOffset, setRotationOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = items.length;

  const stepNext = useCallback(() => {
    setRotationOffset((prev) => prev + 1);
  }, []);

  const stepPrev = useCallback(() => {
    setRotationOffset((prev) => prev - 1);
  }, []);

  useEffect(() => {
    if (isPaused || total === 0) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(stepNext, 2200);
    return () => clearInterval(timer);
  }, [isPaused, total, stepNext]);

  if (total === 0) return null;

  return (
    <div
      className="relative w-full h-[380px] sm:h-[460px] flex items-center justify-center overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Funnel Depth Halo */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full border border-[#C8A25D]/15" />
        <div className="absolute w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] rounded-full border border-[#C8A25D]/20" />
      </div>

      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
      >
        {items.map((item, idx) => {
          // Normalize position in the spiral window [0 .. total-1]
          const pos = ((idx - rotationOffset) % total + total) % total;
          // Show the front-most 12 items spiraling into the funnel depth
          if (pos > 11) return null;

          const angleDeg = pos * 34; // helical step angle
          const angleRad = (angleDeg * Math.PI) / 180;
          const radius = 250 - pos * 17; // funnel tapers inward
          const x = Math.sin(angleRad) * radius;
          const y = Math.cos(angleRad) * (radius * 0.42) - (pos - 4) * 6;
          const z = -pos * 58; // recedes deep into funnel
          const scale = Math.max(0.32, 1 - pos * 0.062);
          const opacity = Math.max(0.15, 1 - pos * 0.075);
          const rotateY = -Math.sin(angleRad) * 24;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect?.(idx)}
              className="group absolute w-[150px] sm:w-[195px] h-[112px] sm:h-[146px] rounded-xl overflow-hidden bg-gray-100 border border-black/15 shadow-lg transition-all duration-700 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25D]"
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 30 - pos,
              }}
              aria-label={`View ${item.alt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                {item.id} / {total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Funnel Navigation Controls */}
      <button
        type="button"
        onClick={stepPrev}
        className="absolute left-3 sm:left-8 z-40 w-10 h-10 rounded-full bg-white/90 hover:bg-[#C8A25D] text-[#111827] hover:text-black border border-gray-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Rotate spiral backward"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={stepNext}
        className="absolute right-3 sm:right-8 z-40 w-10 h-10 rounded-full bg-white/90 hover:bg-[#C8A25D] text-[#111827] hover:text-black border border-gray-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Rotate spiral forward"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
