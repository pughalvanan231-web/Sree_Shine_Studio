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
        title="Gallery & Concept Showcases"
        description="Explore demonstration concepts across Corporate Events, Product Launches, Catering & Hospitality, Web & Mobile, Digital & Branding, and Visual Merchandising."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-white text-[#111827]">
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Gallery &amp; Concept Showcases
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827]">
              Selected Capabilities &amp; Concept Studies
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Clearly labeled demonstration concepts illustrating our integrated capabilities across corporate events, catering, web &amp; mobile engineering, branding, and visual merchandising.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container">
            <div
              className="flex items-center gap-2 sm:gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none"
              role="tablist"
              aria-label="Filter work by category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0",
                      isActive
                        ? "bg-[#111827] text-white"
                        : "bg-[#F9FAFB] text-gray-600 hover:text-[#111827] border border-gray-200"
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
                  className="group light-card overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <ResponsiveImage
                      src={project.thumbnail}
                      alt={project.title}
                      className="group-hover:scale-[1.08] transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#A67C1E] block">
                        {project.category}
                      </span>
                      <h2 className="text-lg font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-gray-500 pt-3 border-t border-gray-100 block">
                      {project.client}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CurvedWorkShowcase />

        <section className="py-14 bg-[#F9FAFB] border-t border-gray-200 text-center">
          <div className="site-container max-w-xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Have an Upcoming Event or Project?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
