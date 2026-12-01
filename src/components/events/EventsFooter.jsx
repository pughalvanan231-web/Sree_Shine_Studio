import { ArrowUp } from "lucide-react";

export default function EventsFooter() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] text-[#ECE5D8] border-t border-white/10 py-10 sm:py-12">
      <div className="site-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-widest text-[#9CA3AF] hover:text-[#C8A25D] transition-colors"
            aria-label="Scroll back to top"
          >
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#C8A25D]">
              <ArrowUp className="w-3.5 h-3.5 text-[#C8A25D]" />
            </div>
            <span className="font-medium">Back to Top</span>
          </button>

          <div className="text-xs text-[#9CA3AF] tracking-wide">
            © {currentYear} <span className="text-[#ECE5D8] font-medium">Sunshine Event Management</span>. All rights reserved.
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#9CA3AF]">
            <span className="text-[#C8A25D] uppercase tracking-wider text-[11px]">Follow</span>
            <a
              href="https://www.behance.net/gokuldesigner1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ECE5D8] hover:text-[#C8A25D] transition-colors"
            >
              Behance
            </a>
            <a
              href="https://www.linkedin.com/in/sree-shine-studio-276570438?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ECE5D8] hover:text-[#C8A25D] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/sunshine_events_a2z?avpt=MXdiZ3RoajVraDEyOQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ECE5D8] hover:text-[#C8A25D] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
