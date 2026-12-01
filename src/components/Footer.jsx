import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import LogoImage from "../assets/images/Logo.png";
import { COMPANY_PROFILE } from "../content/company";
import { FOOTER_COLUMNS } from "../content/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111827] text-gray-300 border-t border-gray-800 pt-14 pb-8">
      <div className="site-container space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-800">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/home" className="inline-flex items-center gap-3">
              <img
                src={LogoImage}
                alt="Sunshine Corporate Logo"
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
              <div>
                <strong className="block text-sm font-extrabold tracking-wide text-white">
                  SUNSHINE CORPORATE
                </strong>
                <span className="block text-[10px] uppercase tracking-widest text-[#C8A25D]">
                  IT &amp; Event Management
                </span>
              </div>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">
              {COMPANY_PROFILE.positioning}
            </p>
            <p className="text-xs text-gray-500">
              {COMPANY_PROFILE.regionalStrength.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8A25D]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What We Do */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8A25D]">
              What We Do
            </h3>
            <ul className="space-y-2 text-xs">
              {FOOTER_COLUMNS.divisions.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8A25D]">
              Contact Us
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-white font-medium">Phone:</span>{" "}
                <a
                  href={`tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_PROFILE.contact.phone}
                </a>
              </li>
              <li>
                <span className="text-white font-medium">Email:</span>{" "}
                {COMPANY_PROFILE.contact.email}
              </li>
              <li>
                <span className="text-white font-medium">Regions:</span> Coimbatore · Tiruppur · Erode
              </li>
              <li className="text-[11px] text-gray-500 pt-1">
                Privacy Policy [PLACEHOLDER] · Terms [PLACEHOLDER]
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Scroll back to top"
          >
            <span className="w-7 h-7 rounded-full border border-gray-700 flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5 text-[#C8A25D]" />
            </span>
            <span>Back to Top</span>
          </button>

          <p className="text-center text-gray-400">
            © {currentYear} {COMPANY_PROFILE.brandName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-gray-400">
            <a
              href="https://www.behance.net/gokuldesigner1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Behance
            </a>
            <a
              href="https://www.linkedin.com/in/sree-shine-studio-276570438?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/sree_shine_studio?utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
