import { User } from "lucide-react";

const FOUNDERS = [
  {
    id: "founder-1",
    badge: "Founder 01",
    name: "Founder Name",
    role: "Co-Founder & Managing Director",
    bio: "Leading Sunshine's vision across enterprise technology, creative production, and client partnerships.",
    image: null, // Replace null with imported founder photo 1
  },
  {
    id: "founder-2",
    badge: "Founder 02",
    name: "Co-Founder Name",
    role: "Co-Founder & Creative Head",
    bio: "Driving design systems, digital growth, and end-to-end execution across Tamil Nadu and beyond.",
    image: null, // Replace null with imported founder photo 2
  },
];

export default function FoundersSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F9FAFB] border-t border-gray-200">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
          <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
            Leadership
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827]">
            Meet Our Founders
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            The leadership team behind Sunshine IT Services and Digital Solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.id}
              className="rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="aspect-[4/5] bg-gradient-to-br from-[#F3EFE7] to-[#E8E0D2] flex flex-col items-center justify-center p-6 relative overflow-hidden">
                {founder.image ? (
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center space-y-3 border-2 border-dashed border-[#C8A25D]/50 rounded-xl w-full h-full p-6">
                    <div className="w-16 h-16 rounded-full bg-[#111827] text-[#C8A25D] flex items-center justify-center shadow-md">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#A67C1E] block">
                        {founder.badge}
                      </span>
                      <p className="text-sm font-semibold text-[#111827] mt-1">
                        Founder Photo Placeholder
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Ready for portrait image
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-1.5 text-center">
                <h3 className="text-lg font-extrabold text-[#111827]">
                  {founder.name}
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A67C1E] block">
                  {founder.role}
                </span>
                <p className="text-xs sm:text-sm text-gray-600 pt-1 leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
