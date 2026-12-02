import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { BURN_VERTEX_SHADER, BURN_FRAGMENT_SHADER } from "./BurnShader";
import { BurnParticles } from "./BurnParticles";
import "./BurnCarousel.css";

function normalizeImages(images = []) {
  return images.map((item, idx) =>
    typeof item === "string"
      ? { src: item, alt: `Slide ${idx + 1}`, caption: "" }
      : { src: item.src, alt: item.alt || `Slide ${idx + 1}`, caption: item.caption || "" }
  );
}

export default function BurnCarousel({
  images = [],
  autoPlay = true,
  interval = 4800,
  transitionDuration = 2400,
  pauseOnHover = true,
  showControls = true,
  showIndicators = true,
  defaultIgnition = { x: 0.5, y: 0.5 },
  onImageChange,
  onTransitionStart,
  onTransitionComplete,
  className = "",
}) {
  const slides = normalizeImages(images);
  const total = slides.length;

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fallbackCanvasRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isWebGLReady, setIsWebGLReady] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const currentIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const touchStartXRef = useRef(null);

  // Three.js mutable refs (zero React re-renders during 60fps loop)
  const threeRef = useRef({
    renderer: null,
    scene: null,
    camera: null,
    material: null,
    geometry: null,
    particles: null,
    rafId: null,
    textureCache: new Map(),
    transitionStart: 0,
    targetIndex: 0,
    lastFrameTime: 0,
  });

  const loadTexture = useCallback((src) => {
    const cache = threeRef.current.textureCache;
    if (cache.has(src)) {
      return Promise.resolve(cache.get(src));
    }
    return new Promise((resolve, reject) => {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      loader.load(
        src,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.colorSpace = THREE.SRGBColorSpace;
          cache.set(src, tex);
          resolve(tex);
        },
        undefined,
        reject
      );
    });
  }, []);

  // Initialize WebGL Three.js scene
  useEffect(() => {
    if (total === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsWebGLReady(false);
      setIsLoaded(true);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setIsWebGLReady(false);
      setIsLoaded(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(pixelRatio);

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: BURN_VERTEX_SHADER,
      fragmentShader: BURN_FRAGMENT_SHADER,
      uniforms: {
        uTexCurrent: { value: null },
        uTexNext: { value: null },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uSeed: { value: 1.0 },
        uIgnition: { value: new THREE.Vector2(defaultIgnition.x, defaultIgnition.y) },
        uContainerAspect: { value: width / height },
        uCurrentAspect: { value: width / height },
        uNextAspect: { value: width / height },
        uHighDetail: { value: isMobile ? 0.0 : 1.0 },
      },
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const particles = new BurnParticles(isMobile ? 65 : 140);
    scene.add(particles.points);

    threeRef.current.renderer = renderer;
    threeRef.current.scene = scene;
    threeRef.current.camera = camera;
    threeRef.current.material = material;
    threeRef.current.geometry = geometry;
    threeRef.current.particles = particles;
    threeRef.current.lastFrameTime = performance.now();

    let disposed = false;

    // Load initial image texture
    loadTexture(slides[0].src)
      .then((tex) => {
        if (disposed) return;
        const imgAspect = tex.image ? tex.image.width / tex.image.height : width / height;
        material.uniforms.uTexCurrent.value = tex;
        material.uniforms.uTexNext.value = tex;
        material.uniforms.uCurrentAspect.value = imgAspect;
        material.uniforms.uNextAspect.value = imgAspect;
        setIsLoaded(true);
        if (slides.length > 1) {
          loadTexture(slides[1].src).catch(() => {});
        }
      })
      .catch(() => {
        if (!disposed) setIsWebGLReady(false);
      });

    const handleResize = () => {
      if (!container || !renderer || !material) return;
      const r = container.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const h = Math.max(1, r.height);
      renderer.setSize(w, h, false);
      material.uniforms.uContainerAspect.value = w / h;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const animate = (now) => {
      if (disposed) return;
      threeRef.current.rafId = requestAnimationFrame(animate);

      const dt = Math.min((now - threeRef.current.lastFrameTime) / 1000, 0.05);
      threeRef.current.lastFrameTime = now;

      material.uniforms.uTime.value = now * 0.001;

      if (isTransitioningRef.current) {
        const elapsed = now - threeRef.current.transitionStart;
        const rawProgress = Math.min(1, elapsed / transitionDuration);
        // Smooth ease-in-out curve for realistic ignition acceleration & completion
        const eased =
          rawProgress < 0.5
            ? 2 * rawProgress * rawProgress
            : 1 - Math.pow(-2 * rawProgress + 2, 2) / 2;

        material.uniforms.uProgress.value = eased;
        particles.update(
          dt,
          eased,
          material.uniforms.uIgnition.value,
          material.uniforms.uSeed.value,
          material.uniforms.uContainerAspect.value
        );

        if (rawProgress >= 1) {
          isTransitioningRef.current = false;
          const nextIdx = threeRef.current.targetIndex;
          material.uniforms.uTexCurrent.value = material.uniforms.uTexNext.value;
          material.uniforms.uCurrentAspect.value = material.uniforms.uNextAspect.value;
          material.uniforms.uProgress.value = 0;
          particles.reset();

          currentIndexRef.current = nextIdx;
          setCurrentIndex(nextIdx);
          onImageChange?.(nextIdx);
          onTransitionComplete?.(nextIdx);
          if (total > 1) {
            loadTexture(slides[(nextIdx + 1) % total].src).catch(() => {});
          }
        }
      }

      if (material.uniforms.uTexCurrent.value) {
        renderer.render(scene, camera);
      }
    };

    threeRef.current.rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      if (threeRef.current.rafId) cancelAnimationFrame(threeRef.current.rafId);

      threeRef.current.textureCache.forEach((tex) => tex.dispose());
      threeRef.current.textureCache.clear();
      particles.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  // Fallback 2D Canvas rendering when WebGL is unavailable or reduced-motion is on
  useEffect(() => {
    if (isWebGLReady || total === 0) return;
    const canvas = fallbackCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = slides[currentIndex].src;
    img.onload = () => {
      const r = container.getBoundingClientRect();
      canvas.width = r.width;
      canvas.height = r.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };
  }, [isWebGLReady, currentIndex, slides, total]);

  const igniteTo = useCallback(
    async (targetIdx, ignitionPoint = defaultIgnition) => {
      if (total <= 1 || isTransitioningRef.current) return;
      const wrapped = ((targetIdx % total) + total) % total;
      if (wrapped === currentIndexRef.current) return;

      if (!isWebGLReady) {
        currentIndexRef.current = wrapped;
        setCurrentIndex(wrapped);
        onImageChange?.(wrapped);
        return;
      }

      const { material, particles } = threeRef.current;
      if (!material) return;

      isTransitioningRef.current = true;
      onTransitionStart?.(currentIndexRef.current, wrapped);

      try {
        const nextTex = await loadTexture(slides[wrapped].src);
        const container = containerRef.current;
        const rect = container ? container.getBoundingClientRect() : { width: 16, height: 9 };
        const nextAspect = nextTex.image ? nextTex.image.width / nextTex.image.height : rect.width / rect.height;

        material.uniforms.uTexNext.value = nextTex;
        material.uniforms.uNextAspect.value = nextAspect;
        material.uniforms.uIgnition.value.set(ignitionPoint.x, ignitionPoint.y);
        material.uniforms.uSeed.value = Math.random() * 10 + 0.5;
        material.uniforms.uProgress.value = 0;
        particles?.reset();

        threeRef.current.targetIndex = wrapped;
        threeRef.current.transitionStart = performance.now();
      } catch {
        isTransitioningRef.current = false;
      }
    },
    [total, defaultIgnition, isWebGLReady, loadTexture, slides, onImageChange, onTransitionStart]
  );

  const handleNext = useCallback(
    (ignition) => igniteTo(currentIndexRef.current + 1, ignition),
    [igniteTo]
  );

  const handlePrev = useCallback(
    (ignition) => igniteTo(currentIndexRef.current - 1, ignition),
    [igniteTo]
  );

  // Autoplay timer
  useEffect(() => {
    if (!autoPlay || isPaused || total <= 1) return;
    const timer = setInterval(() => {
      if (!isTransitioningRef.current) {
        handleNext();
      }
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, total, handleNext]);

  // Click anywhere on the canvas to ignite from that exact point
  const handleCanvasClick = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    handleNext({ x, y });
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  if (total === 0) return null;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`burn-carousel-root rounded-2xl bg-[#0a0a0a] border border-gray-200 shadow-xl aspect-[16/10] sm:aspect-[16/9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25D] ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Interactive Burn Carousel Showcase"
    >
      {isWebGLReady ? (
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="burn-carousel-canvas"
          aria-label={slides[currentIndex].alt}
        />
      ) : (
        <canvas
          ref={fallbackCanvasRef}
          onClick={handleCanvasClick}
          className="burn-carousel-canvas"
          aria-label={slides[currentIndex].alt}
        />
      )}

      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] text-xs uppercase tracking-widest text-[#C8A25D]">
          Loading Visuals...
        </div>
      )}

      {/* Subtle Hint Badge */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs border border-white/15 text-[11px] font-medium text-white/90">
        <Flame className="w-3.5 h-3.5 text-[#f97316]" />
        <span>Click anywhere on image to ignite</span>
      </div>

      {/* Caption & Counter */}
      <div className="burn-carousel-caption absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 z-20 flex items-end justify-between gap-4 pointer-events-none">
        {slides[currentIndex].caption ? (
          <p className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-xs text-xs text-white/95 max-w-md">
            {slides[currentIndex].caption}
          </p>
        ) : (
          <span />
        )}
        <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-xs text-[11px] font-semibold text-white/90">
          {currentIndex + 1} / {total}
        </span>
      </div>

      {/* Prev / Next Controls */}
      {showControls && total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev({ x: 0.1, y: 0.5 });
            }}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#C8A25D] text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext({ x: 0.9, y: 0.5 });
            }}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#C8A25D] text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Indicators */}
      {showIndicators && total > 1 && total <= 12 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                igniteTo(idx);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentIndex ? "w-5 bg-[#C8A25D]" : "w-1.5 bg-white/40 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
