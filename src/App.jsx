import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import EventsLayout from "./layouts/EventsLayout";

const WelcomePage = lazy(() => import("./pages/WelcomePage"));
const EventsExperiencePage = lazy(() => import("./pages/EventsExperiencePage"));
const EventsAboutPage = lazy(() => import("./pages/EventsAboutPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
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
    <div className="min-h-[60vh] flex items-center justify-center bg-[#0a0a0a]" aria-live="polite">
      <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#C8A25D] uppercase animate-pulse">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C8A25D]" />
        <span>SUNSHINE</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* Shared Entry: Signature Intro Video + Dual-Division Gateway */}
          <Route path="/" element={<WelcomePage />} />

          {/* WORLD 1: Event Management (Isolated Dark Editorial Flolapo Experience) */}
          <Route element={<EventsLayout />}>
            <Route path="events" element={<EventsExperiencePage />} />
            <Route path="events/about" element={<EventsAboutPage />} />
            <Route path="corporate-events" element={<DivisionPage divisionSlug="corporate-events" theme="dark" />} />
            <Route path="corporate-events/:serviceSlug" element={<ServiceTemplatePage divisionSlug="corporate-events" theme="dark" />} />
            <Route path="catering-hospitality" element={<DivisionPage divisionSlug="catering-hospitality" theme="dark" />} />
            <Route path="catering-hospitality/:serviceSlug" element={<ServiceTemplatePage divisionSlug="catering-hospitality" theme="dark" />} />
            <Route path="work" element={<WorkPage />} />
            <Route path="work/:slug" element={<ProjectDetailPage />} />
            <Route path="work-category/:slug" element={<WorkCategoryPage />} />
            <Route path="events/contact" element={<ContactPage division="events" />} />
          </Route>

          {/* WORLD 2: IT & Digital Services (Isolated Light Corporate Experience) */}
          <Route element={<MainLayout />}>
            <Route path="it" element={<HomePage />} />
            <Route path="home" element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />

            <Route path="our-services" element={<ServicesPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />

            <Route path="it-services" element={<DivisionPage divisionSlug="it-services" />} />
            <Route path="it-services/:serviceSlug" element={<ServiceTemplatePage divisionSlug="it-services" />} />

            <Route path="creative-digital" element={<DivisionPage divisionSlug="creative-digital" />} />
            <Route path="creative-digital/:serviceSlug" element={<ServiceTemplatePage divisionSlug="creative-digital" />} />

            <Route path="visual-merchandising" element={<DivisionPage divisionSlug="visual-merchandising" />} />
            <Route path="visual-merchandising/:serviceSlug" element={<ServiceTemplatePage divisionSlug="visual-merchandising" />} />

            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
