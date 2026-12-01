import { Outlet } from "react-router-dom";
import EventsNavbar from "../components/events/EventsNavbar";
import EventsFooter from "../components/events/EventsFooter";
import ScrollToTop from "../components/ScrollToTop";

/**
 * EventsLayout
 * Isolated dark editorial visual environment for World 1 (Event Management).
 */
export default function EventsLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-[#ECE5D8] selection:bg-[#C8A25D]/30 selection:text-white">
      <ScrollToTop />
      <EventsNavbar />

      <main id="main-content" className="flex-1 focus:outline-none overflow-x-clip">
        <Outlet />
      </main>

      <EventsFooter />
    </div>
  );
}
