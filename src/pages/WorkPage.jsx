import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import CurvedWorkShowcase from "../components/CurvedWorkShowcase";
import { PROJECTS, CATEGORIES } from "../content/projects";
import { cn } from "../utils/cn";

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects =
    selectedCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categorySlug === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length
      ),
    [filteredProjects.length]
  );
  const showNext = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % filteredProjects.length
      ),
    [filteredProjects.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <>
      <SeoMeta
        title="Event Gallery & Previous Work | Sunshine Event Management"
        description="Explore our Event Management gallery across Weddings, Receptions, Corporate Events, Product Launches, Celebrations, and Catering & Hospitality."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-[#0a0a0a] text-[#ECE5D8]">
        <section className="pt-28 pb-14 sm:pt-32 sm:pb-16 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
              Event Management Gallery
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#ECE5D8]">
              Selected Event Showcases &amp; Real Executions
            </h1>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              Explore our weddings, traditional ceremonies, corporate conferences, product launches, and A-to-Z catering &amp; hospitality setups.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container">
            <div
              className="flex items-center gap-2 sm:gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none"
              role="tablist"
              aria-label="Filter events by category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setLightboxIndex(null);
                    }}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer",
                      isActive
                        ? "bg-[#C8A25D] text-black"
                        : "bg-[#121212] text-[#9CA3AF] hover:text-white border border-white/15"
                    )}
                    aria-pressed={isActive}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Pure Image-Only Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={project.title}
                  className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/50 overflow-hidden aspect-[4/3] block w-full cursor-pointer transition-colors"
                >
                  <ResponsiveImage
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        <CurvedWorkShowcase theme="dark" />

        <section className="py-14 bg-[#0a0a0a] border-t border-white/10 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
              Ready to Plan Your Upcoming Event?
            </h2>
            <Link
              to="/events/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C8A25D] hover:bg-[#DFB873] text-black text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Image-Only Lightbox Modal */}
      {lightboxIndex !== null && filteredProjects[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <img
            src={filteredProjects[lightboxIndex].thumbnail}
            alt={filteredProjects[lightboxIndex].title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl select-none"
          />

          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
