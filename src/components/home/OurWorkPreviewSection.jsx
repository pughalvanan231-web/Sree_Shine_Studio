import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { PROJECTS } from "../../content/projects";

export default function OurWorkPreviewSection() {
  const previewProjects = PROJECTS.slice(0, 3);

  return (
    <section className="py-20 sm:py-24 bg-white border-t border-[#E2E8F0]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="corp-tag-blue">Our Work</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Selected Capabilities &amp; Concept Showcases
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Clearly labeled demonstration concepts illustrating our integrated capabilities across branding, digital platforms, events, and hospitality.
            </p>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
          >
            <span>Explore Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewProjects.map((project) => (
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
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>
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
  );
}
