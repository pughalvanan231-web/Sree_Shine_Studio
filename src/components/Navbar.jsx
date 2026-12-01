import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import LogoImage from "../assets/images/Logo.png";
import { COMPANY_PROFILE } from "../content/company";

const WHAT_WE_DO_LINKS = [
  { name: "Web Development", path: "/it-services/web-development" },
  { name: "App Development", path: "/it-services/mobile-app-development" },
  { name: "E-Commerce & Enterprise Portals", path: "/it-services/e-commerce-development" },
  { name: "UI/UX Design", path: "/creative-digital/ui-ux-design" },
  { name: "Graphic Design & Branding", path: "/creative-digital/graphic-design" },
  { name: "Digital Marketing & SEO", path: "/creative-digital/digital-marketing" },
  { name: "Video Production", path: "/creative-digital/video-production" },
  { name: "Visual Merchandising", path: "/visual-merchandising" },
  { name: "Product Photography", path: "/creative-digital/product-photography" },
  { name: "HR Services – Recruitment Only", path: "/creative-digital/hr-recruitment" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatWeDoOpen, setWhatWeDoOpen] = useState(false);
  const [mobileWhatWeDoOpen, setMobileWhatWeDoOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setWhatWeDoOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setWhatWeDoOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-50 h-20 bg-white border-b border-gray-200 text-[#111827] flex items-center shadow-xs">
        <div className="site-container w-full flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/it"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25D] rounded-lg"
            aria-label="Sunshine IT & Digital Services — Home"
          >
            <div className="w-11 h-11 rounded-lg bg-[#111827] flex items-center justify-center p-1.5 shrink-0">
              <img
                src={LogoImage}
                alt="Sunshine Corporate Logo"
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
            <div className="leading-tight">
              <strong className="block text-base sm:text-lg font-extrabold tracking-tight text-[#111827]">
                SUNSHINE
              </strong>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A67C1E]">
                IT &amp; Digital Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (IT Services World) */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            <NavLink
              to="/it"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-2 ${
                  isActive ? "text-[#A67C1E] font-semibold" : "text-[#111827] hover:text-[#A67C1E]"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-2 ${
                  isActive ? "text-[#A67C1E] font-semibold" : "text-[#111827] hover:text-[#A67C1E]"
                }`
              }
            >
              About Us
            </NavLink>

            {/* What We Do Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setWhatWeDoOpen(true)}
              onMouseLeave={() => setWhatWeDoOpen(false)}
            >
              <NavLink
                to="/our-services"
                aria-expanded={whatWeDoOpen}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${
                    isActive ? "text-[#A67C1E] font-semibold" : "text-[#111827] hover:text-[#A67C1E]"
                  }`
                }
              >
                <span>What We Do</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    whatWeDoOpen ? "rotate-180 text-[#A67C1E]" : ""
                  }`}
                />
              </NavLink>

              {whatWeDoOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-xl bg-white border border-gray-200 shadow-xl p-2 space-y-0.5">
                    {WHAT_WE_DO_LINKS.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setWhatWeDoOpen(false)}
                        className="block px-3.5 py-2 rounded-lg text-xs font-medium text-[#374151] hover:bg-[#F9FAFB] hover:text-[#A67C1E] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/work"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-2 ${
                  isActive ? "text-[#A67C1E] font-semibold" : "text-[#111827] hover:text-[#A67C1E]"
                }`
              }
            >
              Gallery
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-2 ${
                  isActive ? "text-[#A67C1E] font-semibold" : "text-[#111827] hover:text-[#A67C1E]"
                }`
              }
            >
              Contact Us
            </NavLink>

            <Link
              to="/?skipIntro=1"
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:border-[#A67C1E] hover:text-[#A67C1E] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Switch Division
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-sm font-semibold transition-colors"
            >
              Enquiry
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg border border-gray-200 text-[#111827] hover:bg-gray-100 transition-colors"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white text-[#111827] pt-20 flex flex-col justify-between overflow-y-auto lg:hidden">
          <nav className="site-container py-6 flex flex-col space-y-1" aria-label="Mobile Navigation">
            <NavLink
              to="/home"
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-gray-100 text-base font-semibold"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-gray-100 text-base font-semibold"
            >
              About Us
            </NavLink>

            <div className="border-b border-gray-100">
              <div className="flex items-center justify-between">
                <NavLink
                  to="/our-services"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 py-3 text-base font-semibold"
                >
                  What We Do
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileWhatWeDoOpen(!mobileWhatWeDoOpen)}
                  className="p-2 text-gray-500"
                  aria-label="Toggle What We Do submenu"
                  aria-expanded={mobileWhatWeDoOpen}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileWhatWeDoOpen ? "rotate-180 text-[#A67C1E]" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileWhatWeDoOpen && (
                <div className="pb-3 pl-3 space-y-1.5">
                  {WHAT_WE_DO_LINKS.map((sub) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      onClick={() => setMenuOpen(false)}
                      className="block py-1 text-sm text-gray-600 hover:text-[#A67C1E]"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/work"
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-gray-100 text-base font-semibold"
            >
              Gallery
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-gray-100 text-base font-semibold"
            >
              Contact Us
            </NavLink>

            <div className="pt-4 space-y-2.5">
              <Link
                to="/?skipIntro=1"
                onClick={() => setMenuOpen(false)}
                className="w-full py-2.5 border border-gray-300 text-gray-700 hover:border-[#A67C1E] hover:text-[#A67C1E] rounded-md font-semibold text-xs uppercase tracking-wider text-center block"
              >
                Switch Division
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3 bg-[#111827] text-white rounded-md font-semibold text-sm text-center block"
              >
                Enquiry
              </Link>
            </div>
          </nav>

          <div className="site-container py-5 border-t border-gray-200 text-xs text-gray-500 flex justify-between">
            <span>{COMPANY_PROFILE.shortName}</span>
            <span>{COMPANY_PROFILE.contact.phone}</span>
          </div>
        </div>
      )}
    </>
  );
}
