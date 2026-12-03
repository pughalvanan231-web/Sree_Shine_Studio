import { User } from "lucide-react";
import { motion } from "framer-motion";

const FOUNDERS = [
  {
    id: "founder-1",
    badge: "Founder 01",
    name: "FOUNDER NAME",
    role: "Co-Founder & Managing Director",
    bio: "Leading Sunshine's vision across enterprise technology, creative production, and client partnerships.",
    image: null, // Replace null with imported founder photo 1
    pillBg: "bg-[#EFE7DA]",
    textColor: "text-[#141414]",
    roleColor: "text-[#6B5D4D]",
    staggerClass: "md:-translate-y-4",
  },
  {
    id: "founder-2",
    badge: "Founder 02",
    name: "CO-FOUNDER NAME",
    role: "Co-Founder & Creative Head",
    bio: "Driving design systems, digital growth, and end-to-end execution across Tamil Nadu and beyond.",
    image: null, // Replace null with imported founder photo 2
    pillBg: "bg-[#E8C97A]",
    textColor: "text-[#141414]",
    roleColor: "text-[#4F3F1B]",
    staggerClass: "md:translate-y-6",
  },
];

export default function FoundersSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#0B0F17] text-[#ECE5D8] border-t border-white/10 overflow-hidden">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C8A25D] font-bold block">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Meet Our Founders
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            The leadership team behind Sunshine IT Services and Digital Solutions.
          </p>
        </div>

        {/* Staggered Capsule / Pill Founder Cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 max-w-3xl mx-auto pb-6">
          {FOUNDERS.map((founder, idx) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className={`group relative w-full max-w-[270px] sm:max-w-[285px] h-[470px] sm:h-[500px] rounded-full ${founder.pillBg} ${founder.staggerClass} flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-white/15 transition-shadow`}
            >
              {/* Top Header inside Pill */}
              <div className="pt-12 sm:pt-14 px-6 text-center z-10">
                <span className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${founder.roleColor} opacity-80 mb-1.5`}>
                  {founder.badge}
                </span>
                <h3 className={`text-lg sm:text-xl font-extrabold tracking-wide uppercase ${founder.textColor}`}>
                  {founder.name}
                </h3>
                <p className={`text-xs font-medium mt-0.5 ${founder.roleColor}`}>
                  {founder.role}
                </p>
              </div>

              {/* Bottom Portrait Area inside Pill */}
              <div className="relative w-full h-[64%] mt-auto flex items-end justify-center overflow-hidden">
                {founder.image ? (
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-[82%] h-[88%] mb-5 rounded-t-full rounded-b-full border-2 border-dashed border-[#141414]/25 bg-black/5 flex flex-col items-center justify-center p-5 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#141414] text-[#C8A25D] flex items-center justify-center shadow-lg mb-3 group-hover:scale-110 transition-transform">
                      <User className="w-8 h-8" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#141414]">
                      Add Founder Photo
                    </p>
                    <p className="text-[11px] text-[#141414]/65 mt-1 leading-snug">
                      Portrait fits seamlessly inside capsule
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
