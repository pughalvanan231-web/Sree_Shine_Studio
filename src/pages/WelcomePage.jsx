import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Compass, RotateCcw, FastForward } from "lucide-react";
import gsap from "gsap";
import SeoMeta from "../components/SeoMeta";
import BrandLogo from "../components/BrandLogo";
import LogoImage from "../assets/images/Logo.png";

const INTRO_SEEN_KEY = "sunshine_intro_seen";

export default function WelcomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const shouldSkipIntro =
    searchParams.get("skipIntro") === "1" ||
    (typeof window !== "undefined" && window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1");

  const [isNavigating, setIsNavigating] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(!shouldSkipIntro);
  const [isVideoFading, setIsVideoFading] = useState(false);
  const isNavigatingRef = useRef(false);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const peacockRef = useRef(null);
  const headlineRef = useRef(null);
  const lineRef = useRef(null);
  const subtitleRef = useRef(null);
  const actionsRef = useRef(null);
  const replayBtnRef = useRef(null);
  const timelineRef = useRef(null);

  const playEntranceAnimation = useCallback(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (peacockRef.current) gsap.set(peacockRef.current, { opacity: 1, y: 0 });
      if (headlineRef.current) gsap.set(headlineRef.current, { opacity: 1, y: 0 });
      if (lineRef.current) gsap.set(lineRef.current, { scaleX: 1, opacity: 1 });
      if (subtitleRef.current) gsap.set(subtitleRef.current, { opacity: 1, y: 0 });
      if (actionsRef.current) gsap.set(actionsRef.current, { opacity: 1, y: 0 });
      if (replayBtnRef.current) gsap.set(replayBtnRef.current, { opacity: 1 });
      return;
    }

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Set initial states
    gsap.set(peacockRef.current, { opacity: 0, y: -16, scale: 0.94 });
    gsap.set(headlineRef.current, { opacity: 0, y: 20 });
    gsap.set(lineRef.current, { scaleX: 0, opacity: 0 });
    gsap.set(subtitleRef.current, { opacity: 0, y: 12 });
    gsap.set(actionsRef.current, { opacity: 0, y: 14 });
    gsap.set(replayBtnRef.current, { opacity: 0 });

    const tl = gsap.timeline();
    timelineRef.current = tl;

    // 0.0s – 0.7s: Brand Emblem Subtle Entrance
    tl.to(
      peacockRef.current,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: "power2.out",
      },
      0.0
    );

    // 0.2s – 0.9s: Main Headline Reveal
    tl.to(
      headlineRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      0.2
    );

    // 0.65s – 1.2s: Fine gold accent line draws
    tl.to(
      lineRef.current,
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.6,
        ease: "power2.inOut",
      },
      0.65
    );

    // 0.85s – 1.4s: Supporting sentence reveals
    tl.to(
      subtitleRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
      },
      0.85
    );

    // 1.05s – 1.6s: Entry actions settle into place
    tl.to(
      actionsRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
      },
      1.05
    );

    // 1.5s+: Subtle replay button fade
    tl.to(
      replayBtnRef.current,
      {
        opacity: 0.7,
        duration: 0.4,
      },
      1.5
    );
  }, []);

  const handleVideoEnd = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    }
    setIsVideoFading(true);
    setTimeout(() => {
      setIsVideoPlaying(false);
    }, 500); // smooth fade transition
  }, []);

  // Ensure video plays automatically upon mounting or replaying
  useEffect(() => {
    if (isVideoPlaying && videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Video autoplay notice:", err);
        });
      }
    }
  }, [isVideoPlaying]);

  useEffect(() => {
    if (!isVideoPlaying) {
      playEntranceAnimation();
    }
    return () => {
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, [playEntranceAnimation, isVideoPlaying]);

  const handleEnterWebsite = useCallback(
    (e) => {
      e?.preventDefault();
      if (isNavigatingRef.current) return;
      isNavigatingRef.current = true;
      setIsNavigating(true);

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        navigate("/home");
      } else {
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            opacity: 0,
            y: -10,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
              navigate("/home");
            },
          });
        } else {
          setTimeout(() => navigate("/home"), 300);
        }
      }
    },
    [navigate]
  );

  return (
    <>
      <SeoMeta
        title="Welcome"
        description="Sun Shine Studio — Photography. Branding. Design. Digital experiences. Where creativity comes to life."
      />

      {/* 1. Cinematic Intro Video Overlay */}
      {isVideoPlaying && (
        <div 
          className={`fixed inset-0 z-50 bg-[#0a0a0a] flex items-center justify-center p-2 sm:p-0 transition-opacity duration-500 ease-in-out ${isVideoFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onEnded={handleVideoEnd}
            className="w-full h-full max-w-[94vw] sm:max-w-none max-h-[85vh] sm:max-h-none object-contain md:object-cover md:scale-105"
          >
            <source src="/videos/intro.mp4?v=2" type="video/mp4" />
            <source src="/assets/intro.mp4?v=2" type="video/mp4" />
            <source src="/assets/final logo ind.mp4?v=2" type="video/mp4" />
          </video>

          {/* Floating Skip Intro Button with Safe Area Awareness */}
          <button
            type="button"
            onClick={handleVideoEnd}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 z-50 px-4 py-2 rounded-full bg-black/70 hover:bg-[#C8A25D] text-white hover:text-black border border-white/20 hover:border-[#C8A25D] text-[11px] sm:text-xs uppercase tracking-widest font-semibold backdrop-blur-md transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
            style={{
              top: "max(16px, env(safe-area-inset-top, 16px))",
              right: "max(16px, env(safe-area-inset-right, 16px))",
            }}
            aria-label="Skip Introduction Video"
          >
            <span>Skip Intro</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. Main Central Welcome Landing Stage */}
      <div
        ref={containerRef}
        className="relative h-[100dvh] w-full bg-[#0a0a0a] text-[#ECE5D8] flex flex-col justify-between p-4 sm:p-6 md:p-10 overflow-hidden select-none"
      >
        {/* Background Ambient Radial Glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 45%, rgba(200, 162, 93, 0.08) 0%, rgba(10, 10, 10, 0) 70%)",
          }}
        />

        {/* Top Minimal Bar */}
        <header className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo variant="compact" size="sm" asLink={false} />
          </div>

          <button
            type="button"
            onClick={handleEnterWebsite}
            className="px-5 py-2.5 rounded-full border border-white/20 text-xs uppercase tracking-widest text-[#ECE5D8] hover:text-black hover:bg-[#C8A25D] hover:border-[#C8A25D] transition-all cursor-pointer inline-flex items-center gap-2 font-medium shadow-sm active:scale-95"
            aria-label="Enter Sun Shine Studio Website"
          >
            <span>Enter Website</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C8A25D]" />
          </button>
        </header>

        {/* Main Central Typographic Composition */}
        <main
          id="main-welcome-content"
          className="relative z-10 my-auto w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center py-2 sm:py-4"
        >
          {/* Transparent Brand Emblem */}
          <div
            ref={peacockRef}
            className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mb-3 sm:mb-5 flex items-center justify-center pointer-events-none"
          >
            <img
              src={LogoImage}
              alt="Sun Shine Studio"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(200,162,93,0.35)]"
            />
          </div>

          {/* Main Hero Headline */}
          <h1
            ref={headlineRef}
            className="font-syne text-xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight text-[#ECE5D8] leading-[1.2] max-w-3xl px-2"
          >
            Empowering Brands Through{" "}
            <span className="block mt-1">
              <span className="text-[#C8A25D]">Smart Technology</span> &amp;{" "}
              <span className="text-[#C8A25D]">Iconic Events</span>
            </span>
          </h1>

          {/* Fine Gold Accent Divider Line */}
          <div
            ref={lineRef}
            className="w-20 sm:w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8A25D] to-transparent my-4 sm:my-5 transform origin-center"
            aria-hidden="true"
          />

          {/* Supporting Statement */}
          <div ref={subtitleRef} className="max-w-xl px-4">
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#9CA3AF] font-normal leading-relaxed">
              Shine Corporate IT Services and Event Management is your single-window partner for scaling your digital presence and executing seamless, high-impact corporate gatherings.
            </p>
          </div>

          {/* Entry Actions: Dual Gateway */}
          <div
            ref={actionsRef}
            className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full px-4"
          >
            <Link
              to="/events"
              id="explore-event-management-btn"
              className="w-full sm:w-auto min-h-[42px] px-6 py-2.5 bg-[#C8A25D] text-black hover:bg-[#DFB873] border border-[#C8A25D] font-syne font-bold text-xs uppercase tracking-widest cursor-pointer shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2 rounded-full active:scale-95"
              aria-label="Event Management — Open Event Management Experience"
            >
              <span>Event Management</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </Link>

            <Link
              to="/it"
              id="explore-it-services-btn"
              className="w-full sm:w-auto min-h-[42px] px-6 py-2.5 text-[#ECE5D8] hover:text-white hover:bg-white/10 rounded-full border border-white/20 text-xs uppercase tracking-widest font-medium cursor-pointer transition-all inline-flex items-center justify-center gap-2"
              aria-label="IT Services — Open IT & Corporate Services Experience"
            >
              <Compass className="w-3.5 h-3.5 text-[#C8A25D]" />
              <span>IT Services</span>
            </Link>
          </div>
        </main>

        {/* Bottom Minimal Bar & Replay Control */}
        <footer className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between text-xs text-[#9CA3AF] uppercase tracking-wider pt-4 border-t border-white/10">
          <span>© {new Date().getFullYear()} Sunshine Corporate</span>

          <button
            ref={replayBtnRef}
            type="button"
            onClick={() => {
              setIsVideoFading(false);
              setIsVideoPlaying(true);
            }}
            className="cursor-pointer inline-flex items-center gap-1.5 text-[11px] text-[#ECE5D8] hover:text-[#C8A25D] transition-colors focus-visible:outline-none"
            aria-label="Replay Brand Introduction Video & Animation"
          >
            <RotateCcw className="w-3 h-3 text-[#C8A25D]" />
            <span>Replay Intro</span>
          </button>
        </footer>
      </div>
    </>
  );
}
