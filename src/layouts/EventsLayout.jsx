import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EventsNavbar from "../components/events/EventsNavbar";
import EventsFooter from "../components/events/EventsFooter";
import ScrollToTop from "../components/ScrollToTop";
import { PageTransition } from "../components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

/**
 * EventsLayout
 * Isolated dark editorial visual environment for World 1 (Event Management),
 * powered by GSAP + ScrollTrigger + Lenis smooth scrolling.
 */
export default function EventsLayout() {
  const location = useLocation();
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-[#ECE5D8] selection:bg-[#C8A25D]/30 selection:text-white">
      <ScrollToTop />
      <EventsNavbar />

      <main id="main-content" className="flex-1 focus:outline-none overflow-x-clip">
        <PageTransition routeKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <EventsFooter />
    </div>
  );
}
