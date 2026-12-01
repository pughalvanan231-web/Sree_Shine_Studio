import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const SLIDES = [
  {
    src: MEDIA_MANIFEST.hero.src,
    alt: MEDIA_MANIFEST.hero.alt,
    caption: "Corporate Events · Conferences · Product Launches",
  },
  {
    src: MEDIA_MANIFEST.catering.buffet.src,
    alt: MEDIA_MANIFEST.catering.buffet.alt,
    caption: "A-to-Z Catering & Executive Hospitality",
  },
  {
    src: MEDIA_MANIFEST.itDigital.webDevelopment.src,
    alt: MEDIA_MANIFEST.itDigital.webDevelopment.alt,
    caption: "Corporate IT · Web & Mobile Apps · Digital Branding",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  const current = SLIDES[index];

  return (
    <section className="relative w-full h-[55vh] sm:h-[68vh] lg:h-[76vh] bg-gray-900 overflow-hidden">
      <ResponsiveImage
        src={current.src}
        alt={current.alt}
        priority={true}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

      {/* Left / Right Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#111827] flex items-center justify-center shadow-md transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-14 sm:right-16 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#111827] flex items-center justify-center shadow-md transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Subtle Bottom Label & Dots */}
      <div className="absolute bottom-5 left-0 right-0 site-container flex items-center justify-between gap-4">
        <span className="px-3.5 py-1.5 rounded-md bg-black/65 text-white text-xs font-medium backdrop-blur-xs">
          {current.caption}
        </span>

        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                idx === index ? "bg-[#C8A25D]" : "bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
