import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LogoImage from "../../assets/images/Logo.png";

const EVENT_NAV_LINKS = [
  { name: "Home", path: "/events" },
  { name: "About", path: "/events/about" },
  { name: "Services", path: "/corporate-events" },
  { name: "Gallery", path: "/work" },
  { name: "Contact", path: "/events/contact" },
];

export default function EventsNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 15);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 transition-all duration-300 flex items-center bg-black/25 backdrop-blur-md border-b ${
          isScrolled ? "border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "border-transparent"
        }`}
      >
        <div className="site-container w-full flex items-center justify-between">
          <Link to="/events" className="inline-flex items-center gap-2.5">
            <img
              src={LogoImage}
              alt="Sunshine Event Management"
              className="h-10 sm:h-12 w-auto object-contain"
              loading="eager"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-10 lg:gap-14" aria-label="Event Management Navigation">
            {EVENT_NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/events"}
                className={({ isActive }) =>
                  `text-xs lg:text-sm font-medium tracking-wider uppercase transition-colors ${
                    isActive ? "text-[#C8A25D] font-semibold" : "text-[#ECE5D8] hover:text-[#C8A25D]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/?skipIntro=1"
              className="px-4 py-2 border border-white/20 text-[#ECE5D8] hover:border-[#C8A25D] hover:text-[#C8A25D] rounded-full text-xs font-medium tracking-wider uppercase transition-colors"
            >
              Switch Division
            </Link>
            <Link
              to="/events/contact"
              className="px-5 py-2.5 bg-[#C8A25D] text-black hover:bg-[#DFB873] rounded-full text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              Reach Out
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-[#ECE5D8] hover:text-[#C8A25D]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0a0a0a] text-[#ECE5D8] pt-20 px-6 flex flex-col justify-between md:hidden">
          <nav className="py-6 flex flex-col space-y-4">
            {EVENT_NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-white/10 text-xl font-semibold uppercase tracking-wide text-[#ECE5D8] hover:text-[#C8A25D]"
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/?skipIntro=1"
              onClick={() => setMenuOpen(false)}
              className="mt-4 py-3 border border-white/20 text-[#ECE5D8] hover:border-[#C8A25D] hover:text-[#C8A25D] rounded-full text-center text-xs font-semibold uppercase tracking-wider"
            >
              Switch Division
            </Link>
            <Link
              to="/events/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 py-3.5 bg-[#C8A25D] text-black rounded-full text-center text-xs font-bold uppercase tracking-wider"
            >
              Reach Out
            </Link>
          </nav>
          <div className="py-6 border-t border-white/10 text-xs text-[#9CA3AF]">
            Sunshine Event Management
          </div>
        </div>
      )}
    </>
  );
}
