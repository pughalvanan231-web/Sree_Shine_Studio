import { User, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import FounderKaniskaImg from "../assets/images/founder-kaniska.jpg";
import FounderSreeVarthiniImg from "../assets/images/founder-sree-varthini.jpg";
import CofounderGokulImg from "../assets/images/cofounder-gokul.jpg";
import CofounderRanjithImg from "../assets/images/cofounder-ranjith.jpg";

const FOUNDERS = [
  {
    id: "founder-1",
    experience: "3+ yrs",
    name: "K.M.Kaniska",
    role: "Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Leadership",
    image: FounderKaniskaImg,
  },
  {
    id: "founder-2",
    experience: "3+ yrs",
    name: "S. Sree Varthini",
    role: "Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Strategy & Design",
    image: FounderSreeVarthiniImg,
  },
  {
    id: "cofounder-1",
    experience: "3+ yrs",
    name: "P.Gokul Krishnan",
    role: "Co-Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Operations & Tech",
    image: CofounderGokulImg,
  },
  {
    id: "cofounder-2",
    experience: "3+ yrs",
    name: "S.Ranjith Kumar",
    role: "Co-Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Events & Growth",
    image: CofounderRanjithImg,
    imageStyle: {
      objectPosition: "49% 10%",
      transform: "scale(1.65)",
      transformOrigin: "49% 12%",
    },
  },
];

export default function FoundersSection({ variant = "it" }) {
  const isEvents = variant === "events";
  const orderedLeaders = isEvents
    ? [FOUNDERS[1], FOUNDERS[0], FOUNDERS[2], FOUNDERS[3]]
    : FOUNDERS;
  const subtitle = isEvents
    ? "The leadership team behind Sunshine Event Management."
    : "The leadership team behind Sunshine IT Services and Event Management.";
  const companyLabel = isEvents
    ? "Sunshine Event Management"
    : "Sunshine IT Service and Event";

  return (
    <section
      className={`relative py-20 sm:py-28 border-t overflow-hidden ${
        isEvents
          ? "bg-[#0a0a0a] text-[#ECE5D8] border-white/10"
          : "bg-[#F6F8FB] text-[#111827] border-gray-200/70"
      }`}
    >
      {/* Subtle decorative background circles */}
      <div
        className={`pointer-events-none absolute -right-24 -bottom-24 w-[460px] h-[460px] rounded-full border-[36px] ${
          isEvents ? "border-white/[0.03]" : "border-white/70"
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute left-1/3 top-10 w-[260px] h-[260px] rounded-full border-[24px] ${
          isEvents ? "border-white/[0.02]" : "border-white/60"
        }`}
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        {/* Header matching reference: small index + clean light-weight title */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-14">
          <div className="flex items-start gap-2">
            <span className="text-xs font-bold text-[#C8A25D] mt-2">01</span>
            <h2
              className={`text-4xl sm:text-5xl font-light tracking-tight ${
                isEvents ? "text-[#ECE5D8]" : "text-[#111827]"
              }`}
            >
              Founders &amp; Co-Founders
            </h2>
          </div>
          <p className={`mt-2 text-xs sm:text-sm pl-6 ${isEvents ? "text-[#9CA3AF]" : "text-gray-500"}`}>
            {subtitle}
          </p>
        </div>

        {/* Floating White Cards with Stacked Edge & Right-Side Action Pills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 max-w-4xl mx-auto">
          {orderedLeaders.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Subtle stacked card layers underneath */}
              <div
                className={`absolute inset-x-4 -bottom-2.5 h-6 rounded-2xl border shadow-sm ${
                  isEvents ? "bg-[#121212]/70 border-white/10" : "bg-white/75 border-gray-200/60"
                }`}
              />
              <div
                className={`absolute inset-x-7 -bottom-4 h-6 rounded-2xl border ${
                  isEvents ? "bg-[#121212]/40 border-white/5" : "bg-white/50 border-gray-200/40"
                }`}
              />

              {/* Main Card */}
              <div
                className={`relative rounded-2xl border px-7 pt-7 pb-8 text-center ${
                  isEvents
                    ? "bg-[#121212] border-white/10 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    : "bg-white border-gray-100 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
                }`}
              >
                {/* Circular Portrait Placeholder */}
                <div
                  className={`relative w-28 h-28 mx-auto mt-2 mb-5 rounded-full border-4 overflow-hidden flex items-center justify-center ${
                    isEvents
                      ? "bg-gradient-to-b from-[#1e1e1e] to-[#141414] border-[#C8A25D]/40 shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                      : "bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] border-white shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
                  }`}
                >
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top"
                      style={founder.imageStyle}
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <User className="w-10 h-10 text-[#9CA3AF]" />
                      <span
                        className={`text-[9px] font-bold uppercase tracking-wider mt-1 ${
                          isEvents ? "text-[#C8A25D]" : "text-[#A67C1E]"
                        }`}
                      >
                        Add Photo
                      </span>
                    </div>
                  )}
                </div>

                {/* Serif Name & Role */}
                <h3
                  className={`font-serif text-xl sm:text-2xl font-semibold leading-snug ${
                    isEvents ? "text-[#ECE5D8]" : "text-[#111827]"
                  }`}
                >
                  {founder.name}
                </h3>
                <p className={`text-xs mt-1 ${isEvents ? "text-[#C8A25D]" : "text-gray-400"}`}>
                  {founder.role}
                </p>

                {/* Location / Company Footer */}
                <div
                  className={`mt-5 pt-4 border-t flex items-center justify-center gap-2 text-xs ${
                    isEvents ? "border-white/10 text-[#9CA3AF]" : "border-gray-100 text-gray-500"
                  }`}
                >
                  <Building2 className={`w-3.5 h-3.5 ${isEvents ? "text-[#C8A25D]" : "text-[#A67C1E]"}`} />
                  <span>{companyLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
