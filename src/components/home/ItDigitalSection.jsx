import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResponsiveImage from "../ResponsiveImage";
import { MEDIA_MANIFEST } from "../../content/mediaManifest";

const IT_CARDS = [
  {
    code: "</>",
    title: "Website & Web App Development",
    description:
      "Fast, mobile-responsive, SEO-ready corporate websites, landing pages, and custom web applications.",
    image: MEDIA_MANIFEST.itDigital.webDevelopment,
    href: "/it-services/web-development",
  },
  {
    code: "APP",
    title: "Mobile App Development",
    description:
      "User-friendly Android and iOS applications tailored for customer engagement and internal operations.",
    image: MEDIA_MANIFEST.itDigital.mobileApps,
    href: "/it-services/mobile-app-development",
  },
  {
    code: "EC",
    title: "E-Commerce Platforms",
    description:
      "Complete online storefronts with product catalogs, secure payment gateways, and order tracking.",
    image: MEDIA_MANIFEST.itDigital.ecommerce,
    href: "/it-services/e-commerce-development",
  },
  {
    code: "ERP",
    title: "Business & Enterprise Portals",
    description:
      "Custom partner portals, delegate registration hubs, QR check-in systems, and operational dashboards.",
    image: MEDIA_MANIFEST.itDigital.enterprisePortal,
    href: "/it-services/enterprise-portals",
  },
  {
    code: "UI",
    title: "UI/UX & Digital Infrastructure",
    description:
      "Intuitive user interfaces, responsive prototypes, and scalable frontend/backend architecture.",
    image: MEDIA_MANIFEST.itDigital.uiUxDesign,
    href: "/creative-digital/ui-ux-design",
  },
  {
    code: "OPS",
    title: "Maintenance & Cloud Support",
    description:
      "Reliable hosting, SSL security, speed optimization, backups, and ongoing technical support.",
    image: MEDIA_MANIFEST.itDigital.cloudSupport,
    href: "/it-services/maintenance-cloud-support",
  },
];

export default function ItDigitalSection() {
  return (
    <section id="it-services" className="py-20 sm:py-24 bg-[#0F172A] text-white">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="corp-tag-blue-light">Technology Solutions</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            IT &amp; Digital Engineering
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Future-ready websites, mobile apps, e-commerce platforms, and cloud support engineered for reliability and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {IT_CARDS.map((card) => (
            <Link
              key={card.title}
              to={card.href}
              className="group corp-card-dark overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#090D16]">
                <ResponsiveImage
                  src={card.image.src}
                  alt={card.image.alt}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#0F172A]/90 border border-[#334155] text-[#60A5FA] font-mono text-xs font-bold">
                  {card.code}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#60A5FA]">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
