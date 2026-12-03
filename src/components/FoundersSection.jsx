import { Link } from "react-router-dom";
import { User, Star, MessageSquare, Heart, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const FOUNDERS = [
  {
    id: "founder-1",
    experience: "3+ yrs",
    name: "K.M.Kaniska",
    role: "Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Leadership",
    image: null, // Replace null with imported founder photo 1
  },
  {
    id: "founder-2",
    experience: "3+ yrs",
    name: "S. Sree Varthini",
    role: "Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Strategy & Design",
    image: null, // Replace null with imported founder photo 2
  },
  {
    id: "cofounder-1",
    experience: "3+ yrs",
    name: "P.Gokul Krishnan",
    role: "Co-Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Operations & Tech",
    image: null, // Replace null with imported co-founder photo 1
  },
  {
    id: "cofounder-2",
    experience: "3+ yrs",
    name: "S.Ranjith Kumar",
    role: "Co-Founder",
    location: "Sunshine IT Service and Event",
    rating: "4.1",
    reviews: "Events & Growth",
    image: null, // Replace null with imported co-founder photo 2
  },
];

export default function FoundersSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#F6F8FB] text-[#111827] border-t border-gray-200/70 overflow-hidden">
      {/* Subtle decorative background circles */}
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 w-[460px] h-[460px] rounded-full border-[36px] border-white/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 top-10 w-[260px] h-[260px] rounded-full border-[24px] border-white/60"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        {/* Header matching reference: small index + clean light-weight title */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-14">
          <div className="flex items-start gap-2">
            <span className="text-xs font-bold text-[#C8A25D] mt-2">01</span>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-[#111827]">
              Founders &amp; Co-Founders
            </h2>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-gray-500 pl-6">
            The leadership team behind Sunshine IT Services and Event Management.
          </p>
        </div>

        {/* Floating White Cards with Stacked Edge & Right-Side Action Pills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 max-w-4xl mx-auto">
          {FOUNDERS.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative pr-5"
            >
              {/* Subtle stacked card layers underneath */}
              <div className="absolute inset-x-4 -bottom-2.5 h-6 rounded-2xl bg-white/75 border border-gray-200/60 shadow-sm" />
              <div className="absolute inset-x-7 -bottom-4 h-6 rounded-2xl bg-white/50 border border-gray-200/40" />

              {/* Main White Card */}
              <div className="relative rounded-2xl bg-white border border-gray-100 shadow-[0_18px_45px_rgba(15,23,42,0.06)] px-7 pt-7 pb-8 text-center">
                {/* Top-Left Experience Badge */}
                <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-[#F8FAFC] border border-gray-100 flex items-center justify-center shadow-xs">
                  <span className="text-[11px] font-bold text-[#111827]">
                    {founder.experience}
                  </span>
                </div>

                {/* Top-Right Online/Active Dot */}
                <div className="absolute top-5 right-5 flex flex-col items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[9px] font-semibold uppercase tracking-widest text-gray-400 [writing-mode:vertical-rl]">
                    Active
                  </span>
                </div>

                {/* Circular Portrait Placeholder */}
                <div className="relative w-28 h-28 mx-auto mt-2 mb-5 rounded-full bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB] border-4 border-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] overflow-hidden flex items-center justify-center">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <User className="w-10 h-10 text-[#9CA3AF]" />
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#A67C1E] mt-1">
                        Add Photo
                      </span>
                    </div>
                  )}
                </div>

                {/* Serif Name & Role */}
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#111827] leading-snug">
                  {founder.name}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  {founder.role}
                </p>

                {/* Rating Row */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(4)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#F5B335] text-[#F5B335]"
                      />
                    ))}
                    <Star className="w-3.5 h-3.5 text-[#F5B335]/40" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#A67C1E]">
                    {founder.rating} · {founder.reviews}
                  </span>
                </div>

                {/* Location / Company Footer */}
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Building2 className="w-3.5 h-3.5 text-[#A67C1E]" />
                  <span>{founder.location}</span>
                </div>
              </div>

              {/* Right-Side Floating Circular Action Pills */}
              <div className="absolute right-0 bottom-10 flex flex-col gap-2.5 z-20">
                <Link
                  to="/contact"
                  aria-label={`Message ${founder.name}`}
                  className="w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md hover:shadow-lg flex items-center justify-center text-[#C8A25D] hover:scale-105 transition-transform"
                >
                  <MessageSquare className="w-4 h-4" />
                </Link>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-rose-500"
                >
                  <Heart className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
