import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SeoMeta from "../components/SeoMeta";
import CurvedWorkShowcase from "../components/CurvedWorkShowcase";
import {
  DRIVE_GALLERY_PHOTOS,
  DRIVE_GALLERY_VIDEOS,
  PREWEDDING_DRIVE_PHOTOS,
  RECEPTION_DRIVE_PHOTOS,
  WEDDING_DRIVE_PHOTOS,
} from "../content/driveGallery";
import { cn } from "../utils/cn";

const ALBUM_DEFS = [
  { id: "wedding", label: "Wedding", layout: "circle-mosaic", customPhotos: WEDDING_DRIVE_PHOTOS },
  { id: "reception", label: "Reception", layout: "prism-beams", customPhotos: RECEPTION_DRIVE_PHOTOS },
  { id: "pre-wedding", label: "Pre-Wedding", layout: "diagonal-inset", customPhotos: PREWEDDING_DRIVE_PHOTOS },
  { id: "engagement", label: "Engagement", layout: "radial-arc", start: 112, end: 148 },
  { id: "ceremonies", label: "Traditional Ceremonies", layout: "ribbon-flow", start: 148, end: 185 },
  { id: "celebrations", label: "Celebrations", layout: "diamond-cluster", start: 185, end: 223 },
];

function AlbumEditorialCollage({ album }) {
  const imgs = album.photos.slice(0, 4);
  const p0 = imgs[0]?.thumb;
  const p1 = imgs[1]?.thumb || p0;
  const p2 = imgs[2]?.thumb || p0;
  const p3 = imgs[3]?.thumb || p1;

  if (album.layout === "circle-mosaic") {
    // Inspired by Image 2: Large Circle + Tilted Mosaic Tiles
    return (
      <div className="relative w-full h-full bg-[#101010] overflow-hidden p-3">
        <div className="absolute right-3 top-3 w-[44%] h-[46%] rounded-2xl overflow-hidden rotate-6 border-2 border-white/20 shadow-lg group-hover:rotate-12 group-hover:scale-105 transition-all duration-500">
          <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="absolute right-5 bottom-4 w-[42%] h-[42%] rounded-2xl overflow-hidden -rotate-6 border-2 border-white/20 shadow-lg group-hover:-rotate-12 group-hover:scale-105 transition-all duration-500">
          <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-[58%] aspect-square rounded-full overflow-hidden border-[3px] border-[#C8A25D]/80 shadow-2xl z-10 group-hover:scale-105 transition-transform duration-500">
          <img src={p0} alt={album.label} loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }

  if (album.layout === "prism-beams") {
    // Inspired by Image 4: Diagonal Prism Fan Slices
    return (
      <div className="relative w-full h-full bg-[#0d0d0d] overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:-translate-x-1"
          style={{ clipPath: "polygon(0 0, 38% 0, 26% 100%, 0 100%)" }}
        >
          <img src={p0} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:-translate-y-1"
          style={{ clipPath: "polygon(40% 0, 70% 0, 56% 100%, 28% 100%)" }}
        >
          <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:translate-x-1"
          style={{ clipPath: "polygon(72% 0, 100% 0, 100% 100%, 58% 100%)" }}
        >
          <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }

  if (album.layout === "diagonal-inset") {
    // Inspired by Image 5: Angled Split Collage + Circular Inset
    return (
      <div className="relative w-full h-full bg-[#121212] overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ clipPath: "polygon(0 0, 62% 0, 44% 100%, 0 100%)" }}
        >
          <img src={p0} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ clipPath: "polygon(64% 0, 100% 0, 100% 100%, 46% 100%)" }}
        >
          <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="absolute right-5 bottom-5 w-[38%] aspect-square rounded-full overflow-hidden border-[3px] border-[#C8A25D] shadow-2xl z-10 group-hover:scale-110 transition-transform duration-500">
          <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }

  if (album.layout === "radial-arc") {
    // Inspired by Image 1: Sweeping Curved Arc Wedges
    return (
      <div className="relative w-full h-full bg-[#0f0f0f] overflow-hidden">
        <div
          className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
          style={{ clipPath: "polygon(0 0, 56% 0, 34% 62%, 0 46%)" }}
        >
          <img src={p0} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
          style={{ clipPath: "polygon(58% 0, 100% 0, 100% 52%, 36% 64%)" }}
        >
          <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
          style={{ clipPath: "polygon(0 48%, 35% 65%, 52% 100%, 0 100%)" }}
        >
          <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
          style={{ clipPath: "polygon(37% 66%, 100% 54%, 100% 100%, 54% 100%)" }}
        >
          <img src={p3} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }

  if (album.layout === "ribbon-flow") {
    // Inspired by Image 3: Layered Winding Ribbon Strips
    return (
      <div className="relative w-full h-full bg-[#111111] overflow-hidden p-3 flex flex-col gap-2">
        <div className="flex-1 grid grid-cols-2 gap-2 -skew-x-6 scale-[1.03]">
          <div className="rounded-xl overflow-hidden border border-white/15 group-hover:scale-105 transition-transform duration-500">
            <img src={p0} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden border border-white/15 group-hover:scale-105 transition-transform duration-500">
            <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-2 skew-x-6 scale-[1.03]">
          <div className="rounded-xl overflow-hidden border border-white/15 group-hover:scale-105 transition-transform duration-500">
            <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden border border-white/15 group-hover:scale-105 transition-transform duration-500">
            <img src={p3} alt="" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    );
  }

  // diamond-cluster (Celebrations)
  return (
    <div className="relative w-full h-full bg-[#101010] overflow-hidden p-3">
      <div className="absolute left-3 top-3 w-[48%] h-[54%] rounded-2xl overflow-hidden -rotate-6 border-2 border-white/20 shadow-lg group-hover:-rotate-12 transition-transform duration-500">
        <img src={p0} alt="" loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="absolute right-3 top-5 w-[46%] h-[52%] rounded-2xl overflow-hidden rotate-6 border-2 border-white/20 shadow-lg group-hover:rotate-12 transition-transform duration-500">
        <img src={p1} alt="" loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-3 w-[44%] aspect-square rounded-full overflow-hidden border-[3px] border-[#C8A25D]/85 shadow-2xl z-10 group-hover:scale-110 transition-transform duration-500">
        <img src={p2} alt="" loading="lazy" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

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
        const photos = def.customPhotos || DRIVE_GALLERY_PHOTOS.slice(def.start, def.end);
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

  const featuredFilm = DRIVE_GALLERY_VIDEOS[0];
  const restFilms = DRIVE_GALLERY_VIDEOS.slice(1);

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
              Select any collection below to view the full animated photo gallery or hover to preview our highlight films.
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
              /* Unique Editorial Collage Cards (Click to open animated gallery) */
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
                    className="group relative rounded-3xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/70 overflow-hidden aspect-[4/3] block w-full cursor-pointer shadow-2xl"
                  >
                    <AlbumEditorialCollage album={album} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wide text-[#ECE5D8] group-hover:border-[#C8A25D]/60 group-hover:text-[#C8A25D] transition-colors">
                        {album.label}
                      </span>
                      <span className="text-[11px] font-semibold text-white/80">
                        {album.photos.length} photos →
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              /* Unique Cinema Editorial Showcase for Highlight Films */
              <div className="space-y-8">
                {/* Featured Launchpad-Style Curved Arc Film Showcase */}
                {featuredFilm && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onMouseEnter={() => setHoveredVideoId(featuredFilm.id)}
                    onMouseLeave={() => setHoveredVideoId(null)}
                    onClick={() => setActiveVideo(featuredFilm)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveVideo(featuredFilm);
                      }
                    }}
                    className="group relative rounded-3xl bg-gradient-to-br from-[#161412] via-[#100e0c] to-[#080706] border border-white/10 hover:border-[#C8A25D]/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[320px] sm:min-h-[360px] cursor-pointer shadow-2xl"
                  >
                    <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between z-10">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8A25D]">
                          Featured Cinema Highlight
                        </span>
                        <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-[#ECE5D8] leading-tight">
                          {featuredFilm.title}
                        </h2>
                        <p className="mt-3 text-xs sm:text-sm text-[#9CA3AF]">
                          Hover to preview live motion or click to watch the full highlight film in cinema mode.
                        </p>
                      </div>
                      <div className="pt-6">
                        <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#C8A25D] text-black text-xs font-bold uppercase tracking-wider group-hover:bg-[#DFB873] transition-colors">
                          <Play className="w-4 h-4 fill-current" />
                          <span>Watch Highlight</span>
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 relative min-h-[240px] overflow-hidden">
                      {/* Sweeping Diagonal Arc Frames */}
                      <div
                        className="absolute inset-0"
                        style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%)" }}
                      >
                        <motion.img
                          src={featuredFilm.thumb}
                          alt={featuredFilm.title}
                          animate={
                            hoveredVideoId === featuredFilm.id
                              ? { scale: [1.02, 1.1, 1.06], x: [0, -10, 6] }
                              : { scale: 1, x: 0 }
                          }
                          transition={
                            hoveredVideoId === featuredFilm.id
                              ? { duration: 6, repeat: Infinity, repeatType: "mirror" }
                              : { duration: 0.4 }
                          }
                          className="w-full h-full object-cover"
                        />
                        {hoveredVideoId === featuredFilm.id && (
                          <iframe
                            src={`${featuredFilm.embedUrl}?autoplay=1&mute=1`}
                            title={`${featuredFilm.title} preview`}
                            allow="autoplay; fullscreen"
                            className="absolute inset-0 w-full h-full border-0 pointer-events-none"
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Remaining Films in Tilted Mosaic & Prism Frames */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {restFilms.map((video, idx) => {
                    const isHovered = hoveredVideoId === video.id;
                    const frameVariant = idx % 3;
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
                        className="group relative rounded-3xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/70 overflow-hidden aspect-[4/3] block w-full cursor-pointer transition-all shadow-xl p-2.5"
                      >
                        <div
                          className={cn(
                            "relative w-full h-full overflow-hidden rounded-2xl transition-transform duration-500",
                            frameVariant === 0 && "group-hover:scale-[1.02]",
                            frameVariant === 1 && "group-hover:-rotate-1",
                            frameVariant === 2 && "group-hover:rotate-1"
                          )}
                          style={
                            frameVariant === 1
                              ? { clipPath: "polygon(0 0, 100% 4%, 100% 100%, 0 96%)" }
                              : frameVariant === 2
                              ? { clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)" }
                              : undefined
                          }
                        >
                          {video.isLocal ? (
                            <video
                              src={video.videoUrl}
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              autoPlay={isHovered}
                              className="w-full h-full object-cover -rotate-90 scale-[1.35]"
                            />
                          ) : (
                            <>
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

                              {isHovered && (
                                <iframe
                                  src={`${video.embedUrl}?autoplay=1&mute=1`}
                                  title={`${video.title} preview`}
                                  allow="autoplay; fullscreen"
                                  className="absolute inset-0 w-full h-full border-0 pointer-events-none opacity-95"
                                />
                              )}
                            </>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center pointer-events-none">
                            <span
                              className={`w-14 h-14 rounded-full bg-[#C8A25D] text-black flex items-center justify-center shadow-xl transition-all duration-300 ${
                                isHovered ? "scale-110 ring-4 ring-[#C8A25D]/35 opacity-85" : "opacity-100"
                              }`}
                            >
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </div>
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
            {activeVideo.isLocal ? (
              <div className="w-full h-full flex items-center justify-center bg-black overflow-hidden">
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vw] max-w-[72vh] -rotate-90 object-contain bg-black"
                />
              </div>
            ) : (
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
