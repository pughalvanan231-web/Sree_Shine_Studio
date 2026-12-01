import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

// Route-level dynamic imports for maximum bundle efficiency
const WelcomePage = lazy(() => import("./pages/WelcomePage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const EventsExperiencePage = lazy(() => import("./pages/EventsExperiencePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const WorkCategoryPage = lazy(() => import("./pages/WorkCategoryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const DivisionPage = lazy(() => import("./pages/DivisionPage"));
const ServiceTemplatePage = lazy(() => import("./pages/ServiceTemplatePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white" aria-live="polite">
      <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#A67C1E] uppercase">
        <span className="w-2 h-2 rounded-full bg-[#C8A25D] animate-pulse" />
        <span>Sunshine Corporate</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* 1. Signature Intro Video + Dual-Division Gateway */}
          <Route path="/" element={<WelcomePage />} />

          {/* 2. Main Website Layout */}
          <Route element={<MainLayout />}>
            <Route path="events" element={<EventsExperiencePage />} />
            <Route path="it" element={<HomePage />} />
            <Route path="home" element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />

            {/* Services routes (both /our-services and /services) */}
            <Route path="our-services" element={<ServicesPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />

            {/* Core Corporate Divisions & Individual Service Pages */}
            <Route path="corporate-events" element={<DivisionPage divisionSlug="corporate-events" />} />
            <Route path="corporate-events/:serviceSlug" element={<ServiceTemplatePage divisionSlug="corporate-events" />} />

            <Route path="catering-hospitality" element={<DivisionPage divisionSlug="catering-hospitality" />} />
            <Route path="catering-hospitality/:serviceSlug" element={<ServiceTemplatePage divisionSlug="catering-hospitality" />} />

            <Route path="it-services" element={<DivisionPage divisionSlug="it-services" />} />
            <Route path="it-services/:serviceSlug" element={<ServiceTemplatePage divisionSlug="it-services" />} />

            <Route path="creative-digital" element={<DivisionPage divisionSlug="creative-digital" />} />
            <Route path="creative-digital/:serviceSlug" element={<ServiceTemplatePage divisionSlug="creative-digital" />} />

            <Route path="visual-merchandising" element={<DivisionPage divisionSlug="visual-merchandising" />} />
            <Route path="visual-merchandising/:serviceSlug" element={<ServiceTemplatePage divisionSlug="visual-merchandising" />} />

            {/* Work / Category routes matching Flólapo model */}
            <Route path="work" element={<WorkPage />} />
            <Route path="work/:slug" element={<ProjectDetailPage />} />
            <Route path="work-category/:slug" element={<WorkCategoryPage />} />

            {/* Contact Route */}
            <Route path="contact" element={<ContactPage />} />

            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
