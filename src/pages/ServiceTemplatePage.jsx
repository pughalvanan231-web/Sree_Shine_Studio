import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import ResponsiveImage from "../components/ResponsiveImage";
import {
  DIVISION_META,
  getServiceBySlug,
  getRelatedServices,
} from "../content/serviceCatalog";
import { COMPANY_PROFILE } from "../content/company";
import {
  submitInquiry,
  buildWhatsAppInquiryUrl,
} from "../utils/inquiryService";

export default function ServiceTemplatePage({ divisionSlug }) {
  const { serviceSlug } = useParams();
  const division = DIVISION_META[divisionSlug];
  const service = getServiceBySlug(divisionSlug, serviceSlug);

  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    phone: "",
    details: "",
  });
  const [submitState, setSubmitState] = useState({
    status: "idle",
    message: "",
  });

  if (!division || !service) {
    return (
      <div className="min-h-[70vh] bg-[#F8FAFC] text-[#0F172A] flex flex-col items-center justify-center px-6 text-center space-y-4 pt-24">
        <h1 className="text-2xl sm:text-3xl font-bold">Service Not Found</h1>
        <p className="text-sm text-[#475569] max-w-md">
          The requested service page could not be located. Explore all corporate capabilities below.
        </p>
        <Link
          to={division?.basePath || "/our-services"}
          className="px-6 py-3 bg-[#2563EB] text-white rounded-full text-xs font-bold uppercase tracking-wider"
        >
          Back to {division?.label || "Services"}
        </Link>
      </div>
    );
  }

  const isTech = division.accent === "tech";
  const related = getRelatedServices(service.relatedSlugs);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitState.status === "submitting") return;
    setSubmitState({ status: "submitting", message: "" });
    const res = await submitInquiry({
      ...formState,
      service: `${division.label} — ${service.title}`,
    });
    if (res.ok) {
      setSubmitState({
        status: "success",
        message: `Thank you for your interest in ${service.title}. Our team will review your requirements and reach out shortly.`,
      });
      setFormState({ name: "", company: "", phone: "", details: "" });
    } else if (res.unconfigured) {
      setSubmitState({ status: "unconfigured", message: res.error });
    } else {
      setSubmitState({ status: "error", message: res.error });
    }
  };

  const whatsappFallbackUrl = buildWhatsAppInquiryUrl(
    COMPANY_PROFILE.contact.phone,
    { ...formState, service: service.title, message: formState.details }
  );

  return (
    <>
      <SeoMeta
        title={`${service.title} — ${division.label}`}
        description={service.summary}
        canonicalPath={`/${divisionSlug}/${service.slug}`}
      />

      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* 1. NAVY CORPORATE HERO */}
        <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 bg-[#0F172A] text-white">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <Link
                  to={division.basePath}
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold ${
                    isTech
                      ? "text-[#60A5FA] hover:text-[#93C5FD]"
                      : "text-[#F59E0B] hover:text-[#FBBF24]"
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{division.label}</span>
                </Link>

                <div>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1E293B] border border-[#334155] ${
                      isTech ? "text-[#60A5FA]" : "text-[#F59E0B]"
                    }`}
                  >
                    {division.badge}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  {service.headline}
                </h1>

                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {service.summary}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="#service-inquiry"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      isTech
                        ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                        : "bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706]"
                    }`}
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-[#334155] text-white hover:bg-[#1E293B] rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Contact Team</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#334155] bg-[#1E293B] shadow-2xl">
                  <ResponsiveImage
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    objectPosition={service.heroImage.objectPosition}
                    priority={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DELIVERABLES & SERVICE COMPONENTS (WHITE) */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                What We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Key Deliverables
              </h2>
              <ul className="space-y-3 pt-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] leading-relaxed"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isTech ? "text-[#2563EB]" : "text-[#D97706]"
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                Service Components
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Core Scope &amp; Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {service.components.map((comp) => (
                  <div key={comp.title} className="corp-card-light p-5 space-y-2">
                    <h3 className="text-base font-bold text-[#0F172A]">
                      {comp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {comp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROCESS (LIGHT SLATE) */}
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                Execution Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                How Our Process Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((step) => (
                <div key={step.step} className="corp-card-light p-6 space-y-2.5">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-extrabold text-white ${
                      isTech ? "bg-[#2563EB]" : "bg-[#D97706]"
                    }`}
                  >
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ILLUSTRATIVE GALLERY (WHITE) */}
        {service.gallery && service.gallery.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
            <div className="site-container">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <span className={isTech ? "corp-tag-blue" : "corp-tag-amber"}>
                    Visual Reference
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {service.title} Showcase
                  </h2>
                </div>
                <span className="text-xs text-[#64748B]">
                  Illustrative capability photography
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {service.gallery.map((img, idx) => (
                  <div
                    key={`${img.src}-${idx}`}
                    className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]"
                  >
                    <ResponsiveImage
                      src={img.src}
                      alt={img.alt}
                      objectPosition={img.objectPosition}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. FAQS & PROPOSAL INQUIRY (NAVY) */}
        <section
          id="service-inquiry"
          className="py-16 sm:py-20 bg-[#0F172A] text-white scroll-mt-24"
        >
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <span className="corp-tag-amber-light">Common Questions</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3 pt-1">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-[#1E293B] border border-[#334155] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-semibold text-white"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#60A5FA]" : "text-[#94A3B8]"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed border-t border-[#334155] pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-xs text-[#94A3B8] space-y-1">
                <p>
                  Serving{" "}
                  {COMPANY_PROFILE.regionalStrength.hubs
                    .map((h) => h.city)
                    .join(" · ")}
                </p>
                <p>Direct Line: {COMPANY_PROFILE.contact.phone}</p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#1E293B] border border-[#334155] p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <span className="corp-tag-blue-light">Request a Quote</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Inquire About {service.title}
                  </h2>
                </div>

                {submitState.status === "success" ? (
                  <div className="p-5 rounded-xl bg-[#0F172A] border border-[#60A5FA]/40 text-sm text-white space-y-2">
                    <p className="font-bold text-[#60A5FA]">Inquiry Submitted</p>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {submitState.message}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setSubmitState({ status: "idle", message: "" })
                      }
                      className="text-xs text-[#60A5FA] underline pt-1"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {(submitState.status === "unconfigured" ||
                      submitState.status === "error") && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-[#0F172A] border border-[#F59E0B]/50 text-xs text-[#CBD5E1] space-y-2.5"
                      >
                        <p>{submitState.message}</p>
                        {whatsappFallbackUrl && (
                          <a
                            href={whatsappFallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F59E0B] text-[#090D16] font-bold"
                          >
                            <span>Send via WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="svc-name"
                          className="block text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="svc-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="svc-company"
                          className="block text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold mb-1.5"
                        >
                          Company Name
                        </label>
                        <input
                          id="svc-company"
                          type="text"
                          value={formState.company}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              company: e.target.value,
                            })
                          }
                          placeholder="Organization"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="svc-phone"
                        className="block text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold mb-1.5"
                      >
                        Phone / Email *
                      </label>
                      <input
                        id="svc-phone"
                        type="text"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        placeholder="+91 ... or work email"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="svc-details"
                        className="block text-[11px] uppercase tracking-wider text-[#94A3B8] font-bold mb-1.5"
                      >
                        Project / Event Requirements
                      </label>
                      <textarea
                        id="svc-details"
                        rows={3}
                        value={formState.details}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            details: e.target.value,
                          })
                        }
                        placeholder="Share target dates, headcount, or technical scope..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                        isTech
                          ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                          : "bg-[#F59E0B] text-[#090D16] hover:bg-[#D97706]"
                      }`}
                    >
                      Submit Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 6. RELATED SERVICES (LIGHT) */}
        {related.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#F8FAFC]">
            <div className="site-container">
              <div className="mb-8 space-y-2">
                <span className="corp-tag-blue">Integrated Capabilities</span>
                <h2 className="text-2xl font-extrabold text-[#0F172A]">
                  Related Services
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/${rel.division}/${rel.slug}`}
                    className="group corp-card-light overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#E2E8F0]">
                      <ResponsiveImage
                        src={rel.heroImage.src}
                        alt={rel.heroImage.alt}
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                      <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                        <span>Explore Service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
