import { useSearchParams, Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ContactForm from "../components/ContactForm";
import FaqSection from "../components/FaqSection";
import ScratchCard from "../components/ScratchCard";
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
        title="Contact Us & Enquiry"
        description="Contact Sunshine Corporate IT Services and Event Management for corporate events, catering & hospitality, IT development, digital marketing, and visual merchandising."
        canonicalPath="/contact"
      />

      <div className="min-h-screen bg-white text-[#111827]">
        <section className="py-14 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
              Contact Us
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827]">
              Let&apos;s Plan Your Next Event or Digital Project
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Reach out to our team for a single-window proposal across Corporate Events, Catering &amp; Hospitality, IT Services, Digital Marketing, or Visual Merchandising.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <ContactForm initialService={initialService} />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#F9FAFB] border border-gray-200 space-y-5">
                <h2 className="text-lg font-bold text-[#111827]">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-wider font-bold">
                        Phone &amp; WhatsApp
                      </span>
                      <a
                        href={`tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                        className="text-[#111827] hover:text-[#A67C1E] font-semibold"
                      >
                        {COMPANY_PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-wider font-bold">
                        Email
                      </span>
                      <span className="text-gray-700">
                        {COMPANY_PROFILE.contact.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-wider font-bold">
                        Office &amp; Coverage
                      </span>
                      <p className="text-gray-700 leading-relaxed">
                        {COMPANY_PROFILE.contact.address}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {COMPANY_PROFILE.regionalStrength.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-wider font-bold">
                        Business Hours
                      </span>
                      <span className="text-gray-700">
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
                    className="w-full py-3 px-5 rounded-md bg-[#16A34A] text-white hover:bg-[#15803D] text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#F9FAFB] border border-gray-200 space-y-3">
                <h2 className="text-lg font-bold text-[#111827]">
                  Priority Consultation Card
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Scratch below to reveal your priority discovery &amp; proposal code.
                </p>
                <ScratchCard />
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#F9FAFB] border border-gray-200 space-y-4">
                <h2 className="text-lg font-bold text-[#111827]">
                  Business Divisions
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {Object.values(DIVISION_META).map((div) => (
                    <li key={div.key}>
                      <Link
                        to={div.basePath}
                        className="text-gray-700 hover:text-[#A67C1E] transition-colors flex items-center justify-between py-1.5 border-b border-gray-200"
                      >
                        <span>{div.label}</span>
                        <span className="text-[#A67C1E]">→</span>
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
