import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import { PROJECTS, CATEGORIES } from "../content/projects";
import { cn } from "../utils/cn";

const PREVIOUS_WORK_PHOTOS = [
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

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects =
    selectedCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categorySlug === selectedCategory);

  return (
    <>
      <SeoMeta
        title="Gallery & Concept Showcases"
        description="Explore demonstration concepts across Corporate Events, Product Launches, Catering & Hospitality, Web & Mobile, Digital & Branding, and Visual Merchandising."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-white text-[#111827]">
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Gallery &amp; Concept Showcases
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827]">
              Selected Capabilities &amp; Concept Studies
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Clearly labeled demonstration concepts illustrating our integrated capabilities across corporate events, catering, web &amp; mobile engineering, branding, and visual merchandising.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container">
            <div
              className="flex items-center gap-2 sm:gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none"
              role="tablist"
              aria-label="Filter work by category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0",
                      isActive
                        ? "bg-[#111827] text-white"
                        : "bg-[#F9FAFB] text-gray-600 hover:text-[#111827] border border-gray-200"
                    )}
                    aria-pressed={isActive}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  className="group light-card overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <ResponsiveImage
                      src={project.thumbnail}
                      alt={project.title}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#A67C1E] block">
                        {project.category}
                      </span>
                      <h2 className="text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-gray-500 pt-3 border-t border-gray-100 block">
                      {project.client}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20 bg-[#F9FAFB] border-t border-gray-200">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Previous Work Gallery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Real Event &amp; Execution Highlights
              </h2>
              <p className="text-sm text-gray-600">
                26 snapshots from our previous on-ground setups, stage builds, celebrations, and client executions. Click any photo to view full size.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {PREVIOUS_WORK_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200 border border-gray-200 hover:border-[#C8A25D] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25D]"
                  aria-label={`View ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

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
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors"
              aria-label="Close photo viewer"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev - 1 + PREVIOUS_WORK_PHOTOS.length) % PREVIOUS_WORK_PHOTOS.length);
              }}
              className="absolute left-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <img
              src={PREVIOUS_WORK_PHOTOS[lightboxIndex].src}
              alt={PREVIOUS_WORK_PHOTOS[lightboxIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % PREVIOUS_WORK_PHOTOS.length);
              }}
              className="absolute right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-[#C8A25D] hover:text-black transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <section className="py-14 bg-white border-t border-gray-200 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Have an Upcoming Event or Project?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
