import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import LogoImage from "../assets/images/Logo.png";
import { PRIMARY_NAV } from "../content/navigation";
import { COMPANY_PROFILE } from "../content/company";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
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
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[76px] bg-[#0F172A]/96 backdrop-blur-md border-b border-[#334155] text-white flex items-center">
        <div className="site-container w-full flex items-center justify-between gap-4">
          {/* Corporate Brand Mark */}
          <Link
            to="/home"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] rounded-lg"
            aria-label="Sunshine Corporate — Home"
          >
            <img
              src={LogoImage}
              alt="Sunshine Corporate Logo"
              className="h-10 w-auto object-contain"
              loading="eager"
            />
            <div className="hidden sm:block leading-tight">
              <strong className="block text-base font-extrabold tracking-wide text-white">
                SUNSHINE
              </strong>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                IT &amp; Events
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary Navigation">
            {PRIMARY_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.name;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `text-sm font-medium whitespace-nowrap transition-colors py-2 ${
                        isActive ? "text-white font-semibold" : "text-[#CBD5E1] hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <NavLink
                    to={item.path}
                    aria-expanded={isOpen}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap transition-colors py-2 ${
                        isActive ? "text-white font-semibold" : "text-[#CBD5E1] hover:text-white"
                      }`
                    }
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#60A5FA]" : ""
                      }`}
                    />
                  </NavLink>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50">
                      <div className="rounded-xl bg-[#0F172A] border border-[#334155] shadow-2xl p-2 space-y-0.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full text-sm font-semibold whitespace-nowrap transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden px-3 py-2 border border-[#334155] rounded-lg text-white hover:bg-[#1E293B] transition-colors inline-flex items-center gap-1.5 text-sm font-medium"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0F172A] text-white pt-[76px] flex flex-col justify-between overflow-y-auto lg:hidden">
          <nav className="site-container py-6 flex flex-col space-y-1" aria-label="Mobile Navigation">
            {PRIMARY_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = mobileExpanded === item.name;

              return (
                <div key={item.path} className="border-b border-[#1E293B]">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex-1 py-3.5 text-base font-semibold transition-colors ${
                          isActive ? "text-[#60A5FA]" : "text-[#CBD5E1] hover:text-white"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isExpanded ? null : item.name)}
                        className="p-2.5 text-[#94A3B8] hover:text-white"
                        aria-label={`Toggle ${item.name} submenu`}
                        aria-expanded={isExpanded}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? "rotate-180 text-[#60A5FA]" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && isExpanded && (
                    <div className="pb-3 pl-3 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={() => setMenuOpen(false)}
                          className="block py-1.5 text-sm text-[#94A3B8] hover:text-white"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-5">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full font-semibold text-sm text-center block transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>

          <div className="site-container py-5 border-t border-[#1E293B] text-xs text-[#94A3B8] flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>{COMPANY_PROFILE.brandName}</span>
            <span>{COMPANY_PROFILE.contact.phone}</span>
          </div>
        </div>
      )}
    </>
  );
}
