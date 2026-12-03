import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import CurvedWorkShowcase from "../components/CurvedWorkShowcase";
import {
  DRIVE_GALLERY_PHOTOS,
  DRIVE_GALLERY_VIDEOS,
} from "../content/driveGallery";
import { cn } from "../utils/cn";

const PAGE_SIZE = 24;

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState("photos"); // "photos" | "videos"
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const visiblePhotos = DRIVE_GALLERY_PHOTOS.slice(0, visibleCount);
  const hasMorePhotos = visibleCount < DRIVE_GALLERY_PHOTOS.length;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null
          ? null
          : (prev - 1 + DRIVE_GALLERY_PHOTOS.length) % DRIVE_GALLERY_PHOTOS.length
      ),
    []
  );
  const showNext = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % DRIVE_GALLERY_PHOTOS.length
      ),
    []
  );

  useEffect(() => {
    if (lightboxIndex === null && !activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        setActiveVideo(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === "ArrowLeft") showPrev();
        if (e.key === "ArrowRight") showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, activeVideo, closeLightbox, showPrev, showNext]);

  return (
    <>
      <SeoMeta
        title="Event Gallery & Highlights | Sunshine Event Management"
        description="Explore our Event Management photo gallery and wedding/event highlight films."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-[#0a0a0a] text-[#ECE5D8]">
        <section className="pt-28 pb-14 sm:pt-32 sm:pb-16 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
              Event Management Gallery
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#ECE5D8]">
              Event Moments &amp; Highlight Films
            </h1>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              Browse real moments captured across our weddings, receptions, traditional ceremonies, and corporate celebrations.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container">
            <div
              className="flex items-center gap-2.5 mb-10"
              role="tablist"
              aria-label="Gallery media type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "photos"}
                onClick={() => setActiveTab("photos")}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer",
                  activeTab === "photos"
                    ? "bg-[#C8A25D] text-black"
                    : "bg-[#121212] text-[#9CA3AF] hover:text-white border border-white/15"
                )}
              >
                Event Photos ({DRIVE_GALLERY_PHOTOS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "videos"}
                onClick={() => setActiveTab("videos")}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer",
                  activeTab === "videos"
                    ? "bg-[#C8A25D] text-black"
                    : "bg-[#121212] text-[#9CA3AF] hover:text-white border border-white/15"
                )}
              >
                Highlight Films ({DRIVE_GALLERY_VIDEOS.length})
              </button>
            </div>

            {activeTab === "photos" ? (
              <>
                {/* Pure Image-Only Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {visiblePhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View event photo ${idx + 1}`}
                      className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/50 overflow-hidden aspect-[4/3] block w-full cursor-pointer transition-colors"
                    >
                      <img
                        src={photo.thumb}
                        alt={`Sunshine event moment ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </button>
                  ))}
                </div>

                {hasMorePhotos && (
                  <div className="mt-12 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + PAGE_SIZE, DRIVE_GALLERY_PHOTOS.length)
                        )
                      }
                      className="px-7 py-3.5 rounded-full bg-[#121212] hover:bg-[#C8A25D] text-[#ECE5D8] hover:text-black border border-white/15 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Load More Photos ({DRIVE_GALLERY_PHOTOS.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Event Highlight Films Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {DRIVE_GALLERY_VIDEOS.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play ${video.title}`}
                    className="group relative rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/50 overflow-hidden aspect-video block w-full cursor-pointer transition-colors"
                  >
                    <img
                      src={video.thumb}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-[#C8A25D] text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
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
      {lightboxIndex !== null && DRIVE_GALLERY_PHOTOS[lightboxIndex] && (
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

          <img
            src={DRIVE_GALLERY_PHOTOS[lightboxIndex].full}
            alt={`Sunshine event moment ${lightboxIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl select-none"
          />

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
        </div>
      )}

      {/* Video Player Lightbox Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={activeVideo.embedUrl}
              title={activeVideo.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
