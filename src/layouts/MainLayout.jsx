import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingContactBar from "../components/FloatingContactBar";
import { PageTransition } from "../components/motion/MotionPrimitives";

export default function MainLayout() {
  const location = useLocation();
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#111827]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#111827] focus:text-white focus:rounded-full focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <FloatingContactBar />

      <main id="main-content" className="flex-1 focus:outline-none overflow-x-clip">
        <PageTransition routeKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
