import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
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
      <div className="min-h-[70vh] bg-[#0a0a0a] text-[#ECE5D8] flex flex-col items-center justify-center px-6 text-center space-y-4 pt-24">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          Service Not Found
        </h1>
        <p className="text-sm text-[#9CA3AF] max-w-md">
          The requested service page could not be located. Explore all capabilities below.
        </p>
        <Link
          to={division?.basePath || "/our-services"}
          className="px-6 py-3 bg-[#C8A25D] text-black rounded-full text-xs font-semibold uppercase tracking-wider"
        >
          Back to {division?.label || "Services"}
        </Link>
      </div>
    );
  }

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

      <div className="bg-[#0a0a0a] text-[#ECE5D8] min-h-screen">
        <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-white/10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <Link
                  to={division.basePath}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-[#C8A25D] hover:text-[#DFB873]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{division.label}</span>
                </Link>

                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A25D] font-semibold block">
                  {division.badge}
                </span>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ECE5D8] leading-tight">
                  {service.headline}
                </h1>

                <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                  {service.summary}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="#service-inquiry"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8A25D] text-black hover:bg-[#DFB873] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-[#ECE5D8] hover:border-[#C8A25D]/50 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Contact Team</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#151515]">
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

        <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                What We Deliver
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#ECE5D8]">
                Key Deliverables
              </h2>
              <ul className="space-y-3 pt-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-[#121212] border border-white/10 text-xs sm:text-sm text-[#ECE5D8]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#C8A25D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                Service Components
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#ECE5D8]">
                Core Scope &amp; Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {service.components.map((comp) => (
                  <div
                    key={comp.title}
                    className="p-5 rounded-2xl bg-[#121212] border border-white/10 space-y-2"
                  >
                    <h3 className="font-heading text-base font-semibold text-[#ECE5D8]">
                      {comp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {comp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-[#0a0a0a] border-b border-white/10">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                Execution Workflow
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#ECE5D8]">
                How Our Process Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-[#121212] border border-white/10 space-y-2.5"
                >
                  <span className="text-xs font-mono font-bold text-[#C8A25D]">
                    {step.step}
                  </span>
                  <h3 className="font-heading text-base font-semibold text-[#ECE5D8]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {service.gallery && service.gallery.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#0d0d0d] border-b border-white/10">
            <div className="site-container">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                    Visual Reference
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#ECE5D8]">
                    {service.title} Showcase
                  </h2>
                </div>
                <span className="text-[11px] text-[#6B7280]">
                  Illustrative capability photography
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {service.gallery.map((img, idx) => (
                  <div
                    key={`${img.src}-${idx}`}
                    className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#151515]"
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

        <section
          id="service-inquiry"
          className="py-16 sm:py-20 bg-[#0a0a0a] border-b border-white/10 scroll-mt-24"
        >
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                Common Questions
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#ECE5D8]">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3 pt-1">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-[#121212] border border-white/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-medium text-[#ECE5D8]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#C8A25D]" : "text-[#9CA3AF]"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed border-t border-white/5 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8A25D] font-semibold block">
                    Request a Proposal
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#ECE5D8]">
                    Inquire About {service.title}
                  </h2>
                </div>

                {submitState.status === "success" ? (
                  <div className="p-5 rounded-xl bg-[#0a0a0a] border border-[#C8A25D]/40 text-sm text-[#ECE5D8] space-y-2">
                    <p className="font-semibold text-[#C8A25D]">
                      Inquiry Submitted
                    </p>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {submitState.message}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {(submitState.status === "unconfigured" ||
                      submitState.status === "error") && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-[#0a0a0a] border border-[#C8A25D]/40 text-xs text-[#ECE5D8] space-y-2.5"
                      >
                        <p>{submitState.message}</p>
                        {whatsappFallbackUrl && (
                          <a
                            href={whatsappFallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C8A25D] text-black font-semibold"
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
                          className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5"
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
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-sm text-[#ECE5D8] focus:outline-none focus:border-[#C8A25D]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="svc-company"
                          className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                        >
                          Company Name
                        </label>
                        <input
                          id="svc-company"
                          type="text"
                          value={formState.company}
                          onChange={(e) =>
                            setFormState({ ...formState, company: e.target.value })
                          }
                          placeholder="Organization"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-sm text-[#ECE5D8] focus:outline-none focus:border-[#C8A25D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="svc-phone"
                        className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5"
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
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-sm text-[#ECE5D8] focus:outline-none focus:border-[#C8A25D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="svc-details"
                        className="block text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Project / Event Requirements
                      </label>
                      <textarea
                        id="svc-details"
                        rows={3}
                        value={formState.details}
                        onChange={(e) =>
                          setFormState({ ...formState, details: e.target.value })
                        }
                        placeholder="Share target dates, headcount, or technical scope..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-sm text-[#ECE5D8] focus:outline-none focus:border-[#C8A25D]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#C8A25D] text-black hover:bg-[#DFB873] text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      Submit Proposal Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#0d0d0d]">
            <div className="site-container">
              <div className="mb-8 space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8A25D] font-semibold block">
                  Integrated Capabilities
                </span>
                <h2 className="font-heading text-2xl font-bold text-[#ECE5D8]">
                  Related Services
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/${rel.division}/${rel.slug}`}
                    className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#C8A25D]/40 transition-colors overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#151515]">
                      <ResponsiveImage
                        src={rel.heroImage.src}
                        alt={rel.heroImage.alt}
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                      <h3 className="font-heading text-base font-semibold text-[#ECE5D8] group-hover:text-[#C8A25D] transition-colors">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs text-[#C8A25D]">
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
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
