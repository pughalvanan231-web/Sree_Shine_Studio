import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import CurvedWorkShowcase from "../components/CurvedWorkShowcase";
import { PROJECTS, CATEGORIES } from "../content/projects";
import { cn } from "../utils/cn";

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categorySlug === selectedCategory);

  return (
    <>
      <SeoMeta
        title="Event Gallery & Previous Work | Sunshine Event Management"
        description="Explore our Event Management gallery across Weddings, Receptions, Corporate Events, Product Launches, Celebrations, and Catering & Hospitality."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-[#0a0a0a] text-[#ECE5D8]">
        <section className="pt-28 pb-14 sm:pt-32 sm:pb-16 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#C8A25D] font-bold block">
              Event Management Gallery
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#ECE5D8]">
              Selected Event Showcases &amp; Real Executions
            </h1>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              Explore our weddings, traditional ceremonies, corporate conferences, product launches, and A-to-Z catering &amp; hospitality setups.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container">
            <div
              className="flex items-center gap-2 sm:gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none"
              role="tablist"
              aria-label="Filter events by category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer",
                      isActive
                        ? "bg-[#C8A25D] text-black"
                        : "bg-[#121212] text-[#9CA3AF] hover:text-white border border-white/15"
                    )}
                    aria-pressed={isActive}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/40 overflow-hidden flex flex-col transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-black">
                    <ResponsiveImage
                      src={project.thumbnail}
                      alt={project.title}
                      className="group-hover:scale-[1.08] transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8A25D] block">
                        {project.category}
                      </span>
                      <h2 className="text-lg font-bold text-[#ECE5D8] group-hover:text-[#C8A25D] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#6B7280] pt-3 border-t border-white/10 block">
                      {project.client}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CurvedWorkShowcase theme="dark" />

        <section className="py-14 bg-[#0a0a0a] border-t border-white/10 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ECE5D8]">
              Ready to Plan Your Upcoming Event?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C8A25D] hover:bg-[#DFB873] text-black text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
