import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SeoMeta from "../components/SeoMeta";
import CurvedWorkShowcase from "../components/CurvedWorkShowcase";
import {
  DRIVE_GALLERY_PHOTOS,
  DRIVE_GALLERY_VIDEOS,
} from "../content/driveGallery";
import { cn } from "../utils/cn";

const ALBUM_DEFS = [
  { id: "wedding", label: "Wedding", start: 0, end: 38 },
  { id: "reception", label: "Reception", start: 38, end: 76 },
  { id: "pre-wedding", label: "Pre-Wedding", start: 76, end: 112 },
  { id: "engagement", label: "Engagement", start: 112, end: 148 },
  { id: "ceremonies", label: "Traditional Ceremonies", start: 148, end: 185 },
  { id: "celebrations", label: "Celebrations", start: 185, end: 223 },
];

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState("photos"); // "photos" | "videos"
  const [activeAlbumId, setActiveAlbumId] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [activeVideo, setActiveVideo] = useState(null);
  const [hoveredVideoId, setHoveredVideoId] = useState(null);

  const albums = useMemo(
    () =>
      ALBUM_DEFS.map((def) => {
        const photos = DRIVE_GALLERY_PHOTOS.slice(def.start, def.end);
        return {
          ...def,
          cover: photos[0],
          photos,
        };
      }).filter((a) => a.photos.length > 0),
    []
  );

  const activeAlbum = useMemo(
    () => albums.find((a) => a.id === activeAlbumId) || null,
    [albums, activeAlbumId]
  );

  const openAlbum = (albumId) => {
    setActiveAlbumId(albumId);
    setSlideIndex(0);
    setDirection(1);
  };

  const closeAlbum = useCallback(() => {
    setActiveAlbumId(null);
  }, []);

  const showPrev = useCallback(() => {
    if (!activeAlbum) return;
    setDirection(-1);
    setSlideIndex(
      (prev) => (prev - 1 + activeAlbum.photos.length) % activeAlbum.photos.length
    );
  }, [activeAlbum]);

  const showNext = useCallback(() => {
    if (!activeAlbum) return;
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % activeAlbum.photos.length);
  }, [activeAlbum]);

  useEffect(() => {
    if (!activeAlbum && !activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        closeAlbum();
        setActiveVideo(null);
      }
      if (activeAlbum) {
        if (e.key === "ArrowLeft") showPrev();
        if (e.key === "ArrowRight") showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeAlbum, activeVideo, closeAlbum, showPrev, showNext]);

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
              Select any collection below to view the full animated photo gallery or watch our highlight films.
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
                Event Collections ({albums.length})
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
              /* Minimum 6 Clean Album Cover Cards (Click to open animated gallery) */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {albums.map((album, idx) => (
                  <motion.button
                    key={album.id}
                    type="button"
                    onClick={() => openAlbum(album.id)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    whileHover={{ y: -6 }}
                    aria-label={`Open ${album.label} gallery`}
                    className="group relative rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/60 overflow-hidden aspect-[4/3] block w-full cursor-pointer shadow-xl"
                  >
                    <img
                      src={album.cover.thumb}
                      alt={album.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wide text-[#ECE5D8] group-hover:border-[#C8A25D]/60 group-hover:text-[#C8A25D] transition-colors">
                        {album.label}
                      </span>
                      <span className="text-[11px] font-semibold text-white/75">
                        {album.photos.length} photos →
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              /* Event Highlight Films Grid with Hover Preview & Autoplay Animation */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {DRIVE_GALLERY_VIDEOS.map((video, idx) => {
                  const isHovered = hoveredVideoId === video.id;
                  return (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      onMouseEnter={() => setHoveredVideoId(video.id)}
                      onMouseLeave={() => setHoveredVideoId(null)}
                      onClick={() => setActiveVideo(video)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveVideo(video);
                        }
                      }}
                      aria-label={`Play ${video.title}`}
                      className="group relative rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/70 overflow-hidden aspect-video block w-full cursor-pointer transition-all shadow-xl"
                    >
                      {/* Thumbnail with Cinematic Ken Burns Motion on Hover */}
                      <motion.img
                        src={video.thumb}
                        alt={video.title}
                        loading="lazy"
                        animate={
                          isHovered
                            ? { scale: [1.02, 1.12, 1.08], x: [0, -8, 6], y: [0, -4, 4] }
                            : { scale: 1, x: 0, y: 0 }
                        }
                        transition={
                          isHovered
                            ? { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
                            : { duration: 0.4 }
                        }
                        className="w-full h-full object-cover"
                      />

                      {/* Live Embedded Preview on Hover */}
                      {isHovered && (
                        <iframe
                          src={`${video.embedUrl}?autoplay=1&mute=1`}
                          title={`${video.title} preview`}
                          allow="autoplay; fullscreen"
                          className="absolute inset-0 w-full h-full border-0 pointer-events-none opacity-95"
                        />
                      )}

                      {/* Overlay Play Badge & Animated Progress Bar */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center pointer-events-none">
                        <span
                          className={`w-14 h-14 rounded-full bg-[#C8A25D] text-black flex items-center justify-center shadow-xl transition-all duration-300 ${
                            isHovered ? "scale-110 ring-4 ring-[#C8A25D]/35 opacity-85" : "opacity-100"
                          }`}
                        >
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </div>

                      {isHovered && (
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4, ease: "linear" }}
                          className="absolute bottom-0 left-0 right-0 h-1 bg-[#C8A25D] origin-left pointer-events-none"
                        />
                      )}
                    </motion.div>
                  );
                })}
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

      {/* Animated Album Lightbox Viewer */}
      <AnimatePresence>
        {activeAlbum && activeAlbum.photos[slideIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            onClick={closeAlbum}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeAlbum.label} gallery`}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#C8A25D]">
                {activeAlbum.label} · {slideIndex + 1} / {activeAlbum.photos.length}
              </span>
              <button
                type="button"
                onClick={closeAlbum}
                aria-label="Close gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Animated Center Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C8A25D] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={activeAlbum.photos[slideIndex].id}
                  src={activeAlbum.photos[slideIndex].full}
                  alt={`${activeAlbum.label} ${slideIndex + 1}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -60, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[68vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl select-none"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-2 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C8A25D] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Interactive Thumbnail Strip */}
            <div
              className="max-w-5xl w-full mx-auto flex items-center gap-2 overflow-x-auto py-2 px-1 no-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {activeAlbum.photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx >= slideIndex ? 1 : -1);
                    setSlideIndex(idx);
                  }}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === slideIndex
                      ? "border-[#C8A25D] scale-105 opacity-100"
                      : "border-transparent opacity-50 hover:opacity-85"
                  }`}
                >
                  <img
                    src={photo.thumb}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
