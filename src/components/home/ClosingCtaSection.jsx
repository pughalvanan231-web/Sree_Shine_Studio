import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ClosingCtaSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#0F172A] text-white border-t border-[#1E293B]">
      <div className="site-container">
        <div className="rounded-3xl bg-[#1E293B] border border-[#334155] p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-6">
          <span className="corp-tag-amber-light">Let&apos;s Collaborate</span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Let&apos;s Build Something Remarkable Together.
          </h2>

          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto leading-relaxed">
            Planning your next corporate summit, festive office celebration, catering program, or digital platform? Reach out to our team for a tailored proposal.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#090D16] font-bold text-sm transition-all hover:-translate-y-0.5"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm transition-all hover:-translate-y-0.5"
            >
              <span>Talk to Our Team</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
