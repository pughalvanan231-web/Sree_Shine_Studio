import { useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Play, Volume2, VolumeX, X } from "lucide-react";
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

export default function ServiceTemplatePage({ divisionSlug, theme = "light" }) {
  const { serviceSlug } = useParams();
  const division = DIVISION_META[divisionSlug];
  const service = getServiceBySlug(divisionSlug, serviceSlug);

  const [openFaq, setOpenFaq] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const [isLocalMuted, setIsLocalMuted] = useState(true);
  const localVideoRef = useRef(null);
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
      <div className="min-h-[70vh] bg-white text-[#111827] flex flex-col items-center justify-center px-6 text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Service Not Found</h1>
        <p className="text-sm text-gray-600 max-w-md">
          The requested service page could not be located. Explore all capabilities below.
        </p>
        <Link
          to={division?.basePath || "/our-services"}
          className="px-6 py-3 bg-[#111827] text-white rounded-md text-xs font-bold uppercase tracking-wider"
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

      <div className="min-h-screen bg-white text-[#111827]">
        {/* Hero */}
        <section className="py-12 sm:py-16 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Link
                to={division.basePath}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#A67C1E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{division.label}</span>
              </Link>

              <span className="text-[11px] uppercase tracking-widest text-gray-500 font-bold block">
                {division.badge}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] leading-tight">
                {service.headline}
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {service.summary}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to={theme === "dark" ? "/events/contact" : "/contact"}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-[#111827] hover:border-[#C8A25D] rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Contact Team</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                <ResponsiveImage
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  objectPosition={service.heroImage.objectPosition}
                  priority={true}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables & Components */}
        <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                What We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Key Deliverables
              </h2>
              <ul className="space-y-3 pt-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F9FAFB] border border-gray-200 text-xs sm:text-sm text-gray-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#A67C1E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Service Components
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Core Scope &amp; Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {service.components.map((comp) => (
                  <div key={comp.title} className="light-card p-5 space-y-2">
                    <h3 className="text-base font-bold text-[#111827]">
                      {comp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {comp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 sm:py-20 bg-[#F9FAFB] border-b border-gray-200">
          <div className="site-container">
            <div className="max-w-2xl mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Execution Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                How Our Process Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((step) => (
                <div key={step.step} className="light-card p-6 space-y-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#111827] text-[#C8A25D] text-xs font-bold">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#111827]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Illustrative Gallery */}
        {service.gallery && service.gallery.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
            <div className="site-container">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                    Visual Reference
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                    {service.title} Showcase
                  </h2>
                </div>
                <span className="text-xs text-gray-500">
                  Illustrative capability photography
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {service.gallery.map((img, idx) => (
                  <div
                    key={`${img.src}-${idx}`}
                    className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                  >
                    <ResponsiveImage
                      src={img.src}
                      alt={img.alt}
                      objectPosition={img.objectPosition}
                    />
                  </div>
                ))}
              </div>

              {service.showcaseVideos && service.showcaseVideos.length > 0 && (
                <div className="mt-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                      Work Reels &amp; Video Showcase
                    </h3>
                    <span className="text-xs font-semibold text-[#A67C1E]">
                      {service.showcaseVideos.length}{" "}
                      {service.showcaseVideos.length === 1 ? "video" : "videos"}
                    </span>
                  </div>

                  <div
                    className={`grid gap-5 ${
                      service.showcaseVideos.length === 1
                        ? "grid-cols-1 max-w-3xl"
                        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {service.showcaseVideos.map((vid) =>
                      vid.localVideoUrl ? (
                        <div
                          key={vid.id}
                          className="rounded-xl overflow-hidden border border-gray-200 bg-black shadow-xs"
                        >
                          <div className="relative aspect-video w-full bg-black">
                            <video
                              ref={localVideoRef}
                              src={vid.localVideoUrl}
                              autoPlay
                              loop
                              muted={isLocalMuted}
                              playsInline
                              preload="auto"
                              disablePictureInPicture
                              disableRemotePlayback
                              className="w-full h-full object-contain pointer-events-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const nextMuted = !isLocalMuted;
                                setIsLocalMuted(nextMuted);
                                if (localVideoRef.current) {
                                  localVideoRef.current.muted = nextMuted;
                                }
                              }}
                              aria-label={isLocalMuted ? "Unmute video" : "Mute video"}
                              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#C8A25D] text-white hover:text-black border border-white/20 text-xs font-semibold backdrop-blur-sm transition-colors cursor-pointer"
                            >
                              {isLocalMuted ? (
                                <>
                                  <VolumeX className="w-3.5 h-3.5" />
                                  <span>Sound Off</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>Sound On</span>
                                </>
                              )}
                            </button>
                          </div>
                          <div className="px-4 py-3 bg-white border-t border-gray-200">
                            <p className="text-xs sm:text-sm font-semibold text-[#111827] truncate">
                              {vid.name}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <button
                          key={vid.id}
                          type="button"
                          onClick={() => setActiveVideo(vid)}
                          className="group text-left rounded-xl overflow-hidden border border-gray-200 bg-white hover:border-[#C8A25D] shadow-xs transition-all cursor-pointer"
                        >
                          <div className="relative aspect-video bg-gray-900 overflow-hidden">
                            <img
                              src={vid.thumb}
                              alt={vid.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                              <span className="w-12 h-12 rounded-full bg-[#C8A25D] text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </span>
                            </div>
                          </div>
                          <div className="px-4 py-3 border-t border-gray-100">
                            <p className="text-xs sm:text-sm font-semibold text-[#111827] group-hover:text-[#A67C1E] truncate">
                              {vid.name}
                            </p>
                          </div>
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {activeVideo && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#111827] border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <p className="text-sm font-semibold text-white truncate pr-4">
                  {activeVideo.name}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C8A25D] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close video player"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={activeVideo.embedUrl}
                  title={activeVideo.name}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* FAQs & Inquiry */}
        <section
          id="service-inquiry"
          className="py-16 sm:py-20 bg-[#F9FAFB] border-b border-gray-200 scroll-mt-24"
        >
          <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                Common Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3 pt-1">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-white border border-gray-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-semibold text-[#111827]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#A67C1E]" : "text-gray-500"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white border border-gray-200 p-6 sm:p-8 space-y-5 shadow-xs">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-[#A67C1E] font-bold block">
                    Request a Quote
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#111827]">
                    Inquire About {service.title}
                  </h2>
                </div>

                {submitState.status === "success" ? (
                  <div className="p-5 rounded-xl bg-[#F9FAFB] border border-[#C8A25D] text-sm text-[#111827] space-y-2">
                    <p className="font-bold text-[#A67C1E]">Inquiry Submitted</p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {submitState.message}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {(submitState.status === "unconfigured" ||
                      submitState.status === "error") && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-gray-800 space-y-2.5"
                      >
                        <p>{submitState.message}</p>
                        {whatsappFallbackUrl && (
                          <a
                            href={whatsappFallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#16A34A] text-white font-bold"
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
                          className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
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
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F9FAFB] border border-gray-300 text-sm text-[#111827] focus:outline-none focus:border-[#C8A25D]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="svc-company"
                          className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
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
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F9FAFB] border border-gray-300 text-sm text-[#111827] focus:outline-none focus:border-[#C8A25D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="svc-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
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
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F9FAFB] border border-gray-300 text-sm text-[#111827] focus:outline-none focus:border-[#C8A25D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="svc-details"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5"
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
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F9FAFB] border border-gray-300 text-sm text-[#111827] focus:outline-none focus:border-[#C8A25D]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-md bg-[#111827] hover:bg-[#C8A25D] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {related.length > 0 && (
          <section className="py-16 sm:py-20 bg-white">
            <div className="site-container">
              <div className="mb-8 space-y-1.5">
                <span className="text-xs uppercase tracking-widest text-[#A67C1E] font-bold block">
                  Integrated Capabilities
                </span>
                <h2 className="text-2xl font-extrabold text-[#111827]">
                  Related Services
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/${rel.division}/${rel.slug}`}
                    className="group light-card overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                      <ResponsiveImage
                        src={rel.heroImage.src}
                        alt={rel.heroImage.alt}
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#A67C1E] transition-colors">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A67C1E]">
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
