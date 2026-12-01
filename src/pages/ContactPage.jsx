import { useSearchParams, Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ContactForm from "../components/ContactForm";
import FaqSection from "../components/FaqSection";
import { COMPANY_PROFILE } from "../content/company";
import { DIVISION_META } from "../content/serviceCatalog";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const cleanPhone = COMPANY_PROFILE.contact.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        "Hello Sunshine Corporate Team, I would like to discuss a project or event."
      )}`
    : "";

  return (
    <>
      <SeoMeta
        title="Contact Us & Get a Quote"
        description="Contact Sunshine Corporate IT Services and Event Management for corporate events, catering & hospitality, IT development, digital marketing, and visual merchandising."
        canonicalPath="/contact"
      />

      <div className="min-h-screen bg-[#0F172A] text-white">
        {/* Header */}
        <section className="pt-32 sm:pt-40 pb-12 sm:pb-14 border-b border-[#1E293B]">
          <div className="site-container max-w-3xl space-y-4">
            <span className="corp-tag-amber-light">Let&apos;s Collaborate</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Ready to Make Your Brand Shine?
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Planning your next corporate summit, festive office celebration, catering program, or digital product launch? Reach out to our team for a tailored proposal.
            </p>
          </div>
        </section>

        {/* Main Grid */}
        <section className="py-14 sm:py-20">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <ContactForm initialService={initialService} />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#1E293B] border border-[#334155] space-y-5">
                <h2 className="text-lg font-bold text-white">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase tracking-wider font-bold">
                        Phone &amp; WhatsApp
                      </span>
                      <a
                        href={`tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                        className="text-white hover:text-[#60A5FA] font-semibold"
                      >
                        {COMPANY_PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase tracking-wider font-bold">
                        Email
                      </span>
                      <span className="text-[#CBD5E1]">
                        {COMPANY_PROFILE.contact.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase tracking-wider font-bold">
                        Office &amp; Service Regions
                      </span>
                      <p className="text-[#CBD5E1] leading-relaxed">
                        {COMPANY_PROFILE.contact.address}
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        {COMPANY_PROFILE.regionalStrength.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase tracking-wider font-bold">
                        Business Hours
                      </span>
                      <span className="text-[#CBD5E1]">
                        {COMPANY_PROFILE.contact.hours}
                      </span>
                    </div>
                  </div>
                </div>

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 rounded-full bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706] text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#1E293B] border border-[#334155] space-y-4">
                <h2 className="text-lg font-bold text-white">
                  Business Divisions
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {Object.values(DIVISION_META).map((div) => (
                    <li key={div.key}>
                      <Link
                        to={div.basePath}
                        className="text-[#CBD5E1] hover:text-[#60A5FA] transition-colors flex items-center justify-between py-1.5 border-b border-[#334155]"
                      >
                        <span>{div.label}</span>
                        <span className="text-[#60A5FA]">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <FaqSection />
      </div>
    </>
  );
}
