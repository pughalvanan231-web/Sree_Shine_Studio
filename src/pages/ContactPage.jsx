import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowRight, Star, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import { COMPANY_PROFILE } from "../content/company";
import { submitInquiry, buildWhatsAppInquiryUrl } from "../utils/inquiryService";

import WeddingCoverImg from "../assets/images/wedding-cover.jpg";
import ReceptionCoverImg from "../assets/images/reception-cover.jpg";
import DestinationWeddingImg from "../assets/images/destination-wedding-main.jpg";
import EngagementImg from "../assets/images/engagement-main.jpg";
import BabyShowerImg from "../assets/images/baby-shower-cover.jpg";
import PubertyImg from "../assets/images/puberty-cover.jpg";
import BirthdayImg from "../assets/images/birthday-main.jpg";
import AwardsImg from "../assets/images/awards-centre.jpg";
import LaunchImg from "../assets/images/launch-left.jpg";

const ARC_CARDS = [
  { src: WeddingCoverImg, alt: "Traditional Wedding Mandap", angle: -64, yOffset: 155, xOffset: -450, rotate: -34 },
  { src: ReceptionCoverImg, alt: "Grand Reception Stage", angle: -48, yOffset: 88, xOffset: -345, rotate: -25 },
  { src: DestinationWeddingImg, alt: "Destination Wedding", angle: -32, yOffset: 38, xOffset: -235, rotate: -16 },
  { src: EngagementImg, alt: "Engagement Ceremony", angle: -16, yOffset: 10, xOffset: -120, rotate: -8 },
  { src: BabyShowerImg, alt: "Baby Shower Celebration", angle: 0, yOffset: 0, xOffset: 0, rotate: 0 },
  { src: PubertyImg, alt: "Puberty Ceremony", angle: 16, yOffset: 10, xOffset: 120, rotate: 8 },
  { src: BirthdayImg, alt: "Birthday Celebration", angle: 32, yOffset: 38, xOffset: 235, rotate: 16 },
  { src: AwardsImg, alt: "Corporate Award Nights", angle: 48, yOffset: 88, xOffset: 345, rotate: 25 },
  { src: LaunchImg, alt: "Product Launch Event", angle: 64, yOffset: 155, xOffset: 450, rotate: 34 },
];

const SERVICE_CATEGORIES = [
  "Corporate Event Management (Conferences, Launches, Annual Day, Outings, Festive)",
  "Catering & Hospitality (Multi-Cuisine, Buffet, Live Counters, Gala Dining)",
  "Corporate IT Services (Web, Mobile App, E-Commerce, Enterprise Portals, Cloud)",
  "Digital & Creative Services (SEO, Paid Ads, UI/UX, Branding, Brochures)",
  "Visual Merchandising (Retail Displays, Exhibition Stalls, Signage, POS)",
  "A-to-Z Integrated Package (Multiple Divisions)",
];

const BUDGET_RANGES = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹10,00,000",
  "₹10,00,000+",
  "To Be Discussed",
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: initialService,
    budget: "",
    eventDate: "",
    guestCount: "",
    message: "",
    agree: false,
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const cleanPhone = COMPANY_PROFILE.contact.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        "Hello Sunshine Team, I would like to discuss an upcoming event or project."
      )}`
    : "";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    if (!formData.name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Please provide a phone or WhatsApp number.");
      return;
    }
    if (!formData.service) {
      setErrorMsg("Please select a service category.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg("Please share a brief summary of your event or project.");
      return;
    }
    if (!formData.agree) {
      setErrorMsg("Please agree to the Privacy Policy to continue.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const result = await submitInquiry({
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      budget: formData.budget,
      eventDate: formData.eventDate.trim(),
      guestCount: formData.guestCount.trim(),
      message: formData.message.trim(),
    });

    if (result.ok) {
      setStatus("success");
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        service: initialService,
        budget: "",
        eventDate: "",
        guestCount: "",
        message: "",
        agree: false,
      });
    } else {
      setStatus("error");
      setErrorMsg(result.message || "Could not send right now. Please try WhatsApp or email.");
    }
  };

  return (
    <>
      <SeoMeta
        title="Contact Us & Enquiry"
        description="Contact Sunshine Event Management and Corporate IT Services for bespoke celebrations, corporate events, and digital solutions."
        canonicalPath="/contact"
      />

      {/* TOP SECTION: Warm Cream Contact Info + Write Us a Message Form */}
      <section className="bg-[#EFE7DA] text-[#141414] pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Heading + 2x2 Direct Contact Info */}
            <div className="lg:col-span-6 lg:pt-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#141414]">
                Contact us
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#5E574D] max-w-md leading-relaxed">
                We&apos;d love to hear from you. Please fill out this form, and we&apos;ll reply soon.
              </p>

              <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 max-w-lg">
                <div>
                  <h2 className="text-base font-bold text-[#141414]">Email</h2>
                  <p className="mt-1.5 text-xs text-[#6B6359] leading-relaxed">
                    Contact us by email, and we will respond shortly.
                  </p>
                  <a
                    href={`mailto:${COMPANY_PROFILE.contact.email}`}
                    className="mt-2 inline-block text-xs sm:text-sm font-semibold text-[#141414] hover:text-[#9C7741] transition-colors break-all"
                  >
                    {COMPANY_PROFILE.contact.email}
                  </a>
                </div>

                <div>
                  <h2 className="text-base font-bold text-[#141414]">Phone</h2>
                  <p className="mt-1.5 text-xs text-[#6B6359] leading-relaxed">
                    Call us {COMPANY_PROFILE.contact.hours}.
                  </p>
                  <a
                    href={`tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                    className="mt-2 inline-block text-xs sm:text-sm font-semibold text-[#141414] hover:text-[#9C7741] transition-colors"
                  >
                    {COMPANY_PROFILE.contact.phone}
                  </a>
                </div>

                <div>
                  <h2 className="text-base font-bold text-[#141414]">WhatsApp</h2>
                  <p className="mt-1.5 text-xs text-[#6B6359] leading-relaxed">
                    Message our coordination desk directly anytime.
                  </p>
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs sm:text-sm font-semibold text-[#141414] hover:text-[#9C7741] transition-colors"
                    >
                      {COMPANY_PROFILE.contact.phone}
                    </a>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-bold text-[#141414]">Office</h2>
                  <p className="mt-1.5 text-xs text-[#6B6359] leading-relaxed">
                    Serving events &amp; businesses across the region.
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-[#141414] leading-snug">
                    {COMPANY_PROFILE.contact.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Write us a message Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF7F2] rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(20,20,20,0.06)] border border-[#E5DDD0]">
                <h2 className="text-xl sm:text-2xl font-bold text-[#141414] mb-6">
                  Write us a message
                </h2>

                {status === "success" ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-[#141414]">Message Sent!</h3>
                    <p className="text-sm text-[#5E574D] max-w-sm mx-auto">
                      Thank you for reaching out. Our team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-2 px-6 py-2.5 rounded-full bg-[#0B0B0B] text-white text-xs font-semibold hover:bg-[#262626] transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Full name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Company or family name"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@email.com"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Service category *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        >
                          <option value="">Select a service...</option>
                          {SERVICE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Estimated budget
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        >
                          <option value="">Select budget range...</option>
                          {BUDGET_RANGES.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="eventDate"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Event date / Timeline
                        </label>
                        <input
                          id="eventDate"
                          name="eventDate"
                          type="text"
                          value={formData.eventDate}
                          onChange={handleChange}
                          placeholder="e.g. 15 Jan 2027 or Q1"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="guestCount"
                          className="block text-xs font-semibold text-[#141414] mb-1.5"
                        >
                          Estimated guest count
                        </label>
                        <input
                          id="guestCount"
                          name="guestCount"
                          type="text"
                          value={formData.guestCount}
                          onChange={handleChange}
                          placeholder="e.g. 300 guests (if applicable)"
                          className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#141414] mb-1.5"
                      >
                        Project / Event brief *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your venue, requirements, deliverables, or questions..."
                        className="w-full rounded-xl bg-[#EAE2D6] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E867B] border border-transparent focus:border-[#C8A25D] focus:bg-white focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        className="w-4 h-4 rounded-full accent-[#141414] cursor-pointer"
                      />
                      <span className="text-xs text-[#5E574D]">
                        I agree to the Privacy Policy
                      </span>
                    </label>

                    {errorMsg && (
                      <div className="flex items-center justify-between gap-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                        <span className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          {errorMsg}
                        </span>
                        {status === "error" && (
                          <a
                            href={buildWhatsAppInquiryUrl({
                              name: formData.name.trim(),
                              company: formData.company.trim(),
                              email: formData.email,
                              phone: formData.phone,
                              service: formData.service,
                              budget: formData.budget,
                              eventDate: formData.eventDate,
                              guestCount: formData.guestCount,
                              message: formData.message,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold underline shrink-0"
                          >
                            WhatsApp instead
                          </a>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-[#242424] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Send</span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIDDLE SECTION: Radial Arc of Tilted Event Cards + Central Rating & CTA */}
      <section className="relative bg-[#FAF7F2] text-[#141414] pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden">
        <div className="site-container relative">
          {/* Desktop Radial Arc */}
          <div className="hidden lg:block relative h-[290px] w-full max-w-5xl mx-auto pointer-events-none select-none">
            {ARC_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="absolute left-1/2 top-4 w-[138px] h-[148px] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(20,20,20,0.16)] border-2 border-white bg-[#EDE6DC]"
                style={{
                  transform: `translate(calc(-50% + ${card.xOffset}px), ${card.yOffset}px) rotate(${card.rotate}deg)`,
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Mobile / Tablet Curved Strip */}
          <div className="lg:hidden flex items-center justify-center gap-3 overflow-x-auto pb-8 px-2 no-scrollbar">
            {ARC_CARDS.slice(1, 8).map((card, idx) => (
              <div
                key={idx}
                className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-2xl overflow-hidden shadow-md border-2 border-white"
                style={{
                  transform: `rotate(${(idx - 3) * 4}deg) translateY(${Math.abs(idx - 3) * 4}px)`,
                }}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Central Rating + Heading + Pill CTA */}
          <div className="relative z-10 max-w-xl mx-auto text-center lg:-mt-16">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#F5B335] text-[#F5B335]"
                />
              ))}
            </div>
            <p className="text-xs font-bold text-[#141414]">4.9 ratings</p>
            <p className="text-[11px] text-[#787066] mb-6">
              Trusted by 1,000+ families &amp; enterprises
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#141414] leading-[1.1]">
              Ready to Plan
              <span className="block font-serif italic font-normal mt-1">
                Your Next Event?
              </span>
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-[#5E574D] max-w-md mx-auto leading-relaxed">
              Partner with Sunshine for seamless celebrations, corporate galas, and digital experiences from start to finish.
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                to="/events"
                className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0B0B0B] text-white text-xs sm:text-sm font-semibold hover:bg-[#242424] transition-colors shadow-lg"
              >
                <span>Explore Our Events</span>
                <span className="w-7 h-7 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
