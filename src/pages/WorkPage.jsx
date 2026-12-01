import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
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
        title="Our Work & Concept Showcases"
        description="Explore demonstration concepts across Corporate Events, Product Launches, Catering & Hospitality, Web & Mobile, Digital & Branding, and Visual Merchandising."
        canonicalPath="/work"
      />

      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Navy Header */}
        <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#0F172A] text-white">
          <div className="site-container max-w-3xl space-y-3">
            <span className="corp-tag-amber-light">
              Our Work &amp; Concept Showcases
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Selected Capabilities &amp; Concept Studies
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Clearly labeled demonstration concepts illustrating our integrated execution across corporate events, catering, web &amp; mobile engineering, branding, and visual merchandising.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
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
                        ? "bg-[#2563EB] text-white"
                        : "bg-white text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0]"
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
                  className="group corp-card-light overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E2E8F0]">
                    <ResponsiveImage
                      src={project.thumbnail}
                      alt={project.title}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] block">
                        {project.category}
                      </span>
                      <h2 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#64748B] pt-3 border-t border-[#E2E8F0] block">
                      {project.client}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-[#0F172A] text-white">
          <div className="site-container text-center max-w-xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Have a Project or Event in Mind?
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5E1]">
              Share your requirements and our team will prepare a tailored proposal.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F59E0B] hover:bg-[#D97706] text-[#090D16] font-bold text-xs uppercase tracking-wider rounded-full transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
