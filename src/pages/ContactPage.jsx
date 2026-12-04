import { useState, useRef, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  Check,
  Sparkles,
  Utensils,
  Code2,
  Palette,
  Store,
  Layers,
  Camera,
  Heart,
  Crown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SeoMeta from "../components/SeoMeta";
import { COMPANY_PROFILE } from "../content/company";
import { submitInquiry, getInquiryEndpoint, buildWhatsAppInquiryUrl } from "../utils/inquiryService";

import WeddingCoverImg from "../assets/images/wedding-cover.jpg";
import ReceptionCoverImg from "../assets/images/reception-cover.jpg";
import DestinationWeddingImg from "../assets/images/destination-wedding-main.jpg";
import EngagementImg from "../assets/images/engagement-main.jpg";
import BabyShowerImg from "../assets/images/baby-shower-cover.jpg";
import PubertyImg from "../assets/images/puberty-cover.jpg";
import BirthdayImg from "../assets/images/birthday-main.jpg";
import AwardsImg from "../assets/images/awards-centre.jpg";
import LaunchImg from "../assets/images/launch-left.jpg";

const EVENT_SERVICE_CATEGORIES = [
  {
    value: "Wedding & Reception Planning",
    label: "Wedding & Reception Planning",
    subtitle: "Mandaps, Stage Production, Floral Decor & Hospitality",
    icon: Heart,
  },
  {
    value: "Destination Wedding & Ceremonies",
    label: "Destination Wedding & Ceremonies",
    subtitle: "Engagement, Baby Shower, Naming & Puberty Functions",
    icon: Crown,
  },
  {
    value: "Corporate Events, Launches & Award Nights",
    label: "Corporate Events, Launches & Award Nights",
    subtitle: "Conferences, Product Reveals & Annual Day Galas",
    icon: Sparkles,
  },
  {
    value: "Catering & Hospitality",
    label: "Catering & Hospitality",
    subtitle: "Multi-Cuisine, Banana-Leaf Feasts & Live Counters",
    icon: Utensils,
  },
  {
    value: "Event Photography & Videography",
    label: "Event Photography & Videography",
    subtitle: "Candid Stills, 4K Cinema Films & Drone Coverage",
    icon: Camera,
  },
  {
    value: "A-to-Z Complete Event Package",
    label: "A-to-Z Complete Event Package",
    subtitle: "Venue, Decor, Catering & Media Under One Roof",
    icon: Layers,
  },
];

const IT_SERVICE_CATEGORIES = [
  {
    value: "Corporate IT Services (Web, Mobile App, E-Commerce, Enterprise Portals, Cloud)",
    label: "Corporate IT Services",
    subtitle: "Web, Mobile App, E-Commerce, Enterprise Portals, Cloud",
    icon: Code2,
  },
  {
    value: "Digital & Creative Services (SEO, Paid Ads, UI/UX, Branding, Brochures)",
    label: "Digital & Creative Services",
    subtitle: "SEO, Paid Ads, UI/UX, Branding, Brochures",
    icon: Palette,
  },
  {
    value: "Visual Merchandising (Retail Displays, Exhibition Stalls, Signage, POS)",
    label: "Visual Merchandising",
    subtitle: "Retail Displays, Exhibition Stalls, Signage, POS",
    icon: Store,
  },
  {
    value: "A-to-Z Integrated IT & Brand Package",
    label: "A-to-Z Integrated IT & Brand Package",
    subtitle: "Software, Digital Growth & Brand Production Together",
    icon: Layers,
  },
];

const ARC_CARDS = [
  { src: WeddingCoverImg, alt: "Traditional Wedding Mandap", yOffset: 155, xOffset: -450, rotate: -34 },
  { src: ReceptionCoverImg, alt: "Grand Reception Stage", yOffset: 88, xOffset: -345, rotate: -25 },
  { src: DestinationWeddingImg, alt: "Destination Wedding", yOffset: 38, xOffset: -235, rotate: -16 },
  { src: EngagementImg, alt: "Engagement Ceremony", yOffset: 10, xOffset: -120, rotate: -8 },
  { src: BabyShowerImg, alt: "Baby Shower Celebration", yOffset: 0, xOffset: 0, rotate: 0 },
  { src: PubertyImg, alt: "Puberty Ceremony", yOffset: 10, xOffset: 120, rotate: 8 },
  { src: BirthdayImg, alt: "Birthday Celebration", yOffset: 38, xOffset: 235, rotate: 16 },
  { src: AwardsImg, alt: "Corporate Award Nights", yOffset: 88, xOffset: 345, rotate: 25 },
  { src: LaunchImg, alt: "Product Launch Event", yOffset: 155, xOffset: 450, rotate: 34 },
];

export default function ContactPage({ division = "it" }) {
  const isEvents = division === "events";
  const categories = isEvents ? EVENT_SERVICE_CATEGORIES : IT_SERVICE_CATEGORIES;

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    message: "",
    agree: false,
  });
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const serviceDropdownRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        serviceDropdownRef.current &&
        !serviceDropdownRef.current.contains(event.target)
      ) {
        setServiceMenuOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setServiceMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedServiceObj = categories.find(
    (item) => item.value === formData.service || item.label === formData.service
  );

  const cleanPhone = COMPANY_PROFILE.contact.phone.replace(/\D/g, "");
  const whatsappText = isEvents
    ? "Hello Sunshine Event Management Team, I would like to discuss an upcoming event."
    : "Hello Sunshine IT & Digital Team, I would like to discuss a software or digital project.";
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappText)}`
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
      setErrorMsg("Please write a short brief.");
      return;
    }
    if (!formData.agree) {
      setErrorMsg("Please agree to the Privacy Policy to continue.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      message: formData.message.trim(),
      division: isEvents ? "Events" : "IT & Digital",
    };

    const waUrl = buildWhatsAppInquiryUrl(COMPANY_PROFILE.contact.phone, payload);
    setErrorMsg("");

    if (!getInquiryEndpoint()) {
      setLastWhatsappUrl(waUrl);
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: initialService,
        message: "",
        agree: false,
      });
      if (waUrl) {
        const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!popup) {
          window.location.assign(waUrl);
        }
      }
      return;
    }

    setStatus("submitting");
    const result = await submitInquiry(payload);

    if (result.ok || result.unconfigured) {
      setLastWhatsappUrl(waUrl);
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: initialService,
        message: "",
        agree: false,
      });
      if (waUrl) {
        const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!popup) {
          window.location.assign(waUrl);
        }
      }
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Could not send right now. Please try WhatsApp or email.");
    }
  };

  return (
    <>
      <SeoMeta
        title={
          isEvents
            ? "Contact Event Management | Sunshine Events"
            : "Contact IT & Digital Services | Sunshine Corporate"
        }
        description={
          isEvents
            ? "Contact Sunshine Event Management for weddings, corporate events, catering & hospitality, and event photography."
            : "Contact Sunshine IT Services for custom web & mobile apps, cloud portals, SEO, digital marketing, and visual merchandising."
        }
        canonicalPath={isEvents ? "/events/contact" : "/contact"}
      />

      {/* TOP SECTION: Contact Info + Write Us a Message Form */}
      <section
        className={`pb-20 sm:pb-28 ${
          isEvents
            ? "bg-[#0a0a0a] text-[#ECE5D8] pt-28 sm:pt-32 border-b border-white/10"
            : "bg-[#EFE7DA] text-[#141414] pt-16 sm:pt-24"
        }`}
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Heading + 2x2 Direct Contact Info */}
            <div className="lg:col-span-6 lg:pt-4">
              <span
                className={`inline-block text-[11px] font-bold uppercase tracking-[0.2em] mb-3 ${
                  isEvents ? "text-[#C8A25D]" : "text-[#9C7741]"
                }`}
              >
                {isEvents ? "Sunshine Event Management" : "Sunshine IT & Digital"}
              </span>
              <h1
                className={`text-4xl sm:text-5xl font-bold tracking-tight ${
                  isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                }`}
              >
                Contact us
              </h1>
              <p
                className={`mt-3 text-sm sm:text-base max-w-md leading-relaxed ${
                  isEvents ? "text-[#9CA3AF]" : "text-[#5E574D]"
                }`}
              >
                {isEvents
                  ? "Planning a wedding, corporate gala, catering spread, or photography shoot? Fill out this form and our event desk will reply soon."
                  : "Looking to build a website, mobile app, enterprise portal, or digital campaign? Fill out this form and our IT team will reply soon."}
              </p>

              <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 max-w-lg">
                <div>
                  <h2 className={`text-base font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
                    Email
                  </h2>
                  <p className={`mt-1.5 text-xs leading-relaxed ${isEvents ? "text-[#9CA3AF]" : "text-[#6B6359]"}`}>
                    Contact us by email, and we will respond shortly.
                  </p>
                  <a
                    href={`mailto:${COMPANY_PROFILE.contact.email}`}
                    className={`mt-2 inline-block text-xs sm:text-sm font-semibold transition-colors break-all ${
                      isEvents
                        ? "text-[#ECE5D8] hover:text-[#C8A25D]"
                        : "text-[#141414] hover:text-[#9C7741]"
                    }`}
                  >
                    {COMPANY_PROFILE.contact.email}
                  </a>
                </div>

                <div>
                  <h2 className={`text-base font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
                    Phone
                  </h2>
                  <p className={`mt-1.5 text-xs leading-relaxed ${isEvents ? "text-[#9CA3AF]" : "text-[#6B6359]"}`}>
                    Call us {COMPANY_PROFILE.contact.hours}.
                  </p>
                  <div className="mt-2 flex flex-col gap-1">
                    <a
                      href={`tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                      className={`inline-block text-xs sm:text-sm font-semibold transition-colors ${
                        isEvents
                          ? "text-[#ECE5D8] hover:text-[#C8A25D]"
                          : "text-[#141414] hover:text-[#9C7741]"
                      }`}
                    >
                      {COMPANY_PROFILE.contact.phone}
                    </a>
                    {COMPANY_PROFILE.contact.secondaryPhone && (
                      <a
                        href={`tel:${COMPANY_PROFILE.contact.secondaryPhone.replace(/\s+/g, "")}`}
                        className={`inline-block text-xs sm:text-sm font-semibold transition-colors ${
                          isEvents
                            ? "text-[#ECE5D8] hover:text-[#C8A25D]"
                            : "text-[#141414] hover:text-[#9C7741]"
                        }`}
                      >
                        {COMPANY_PROFILE.contact.secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className={`text-base font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
                    WhatsApp
                  </h2>
                  <p className={`mt-1.5 text-xs leading-relaxed ${isEvents ? "text-[#9CA3AF]" : "text-[#6B6359]"}`}>
                    {isEvents
                      ? "Message our event coordination desk directly."
                      : "Message our IT & digital project desk directly."}
                  </p>
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-2 inline-block text-xs sm:text-sm font-semibold transition-colors ${
                        isEvents
                          ? "text-[#ECE5D8] hover:text-[#C8A25D]"
                          : "text-[#141414] hover:text-[#9C7741]"
                      }`}
                    >
                      {COMPANY_PROFILE.contact.phone}
                    </a>
                  )}
                </div>

                <div>
                  <h2 className={`text-base font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
                    Office
                  </h2>
                  <p className={`mt-1.5 text-xs leading-relaxed ${isEvents ? "text-[#9CA3AF]" : "text-[#6B6359]"}`}>
                    Serving clients across the region.
                  </p>
                  <p
                    className={`mt-2 text-xs sm:text-sm font-semibold leading-snug ${
                      isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                    }`}
                  >
                    {COMPANY_PROFILE.contact.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Write us a message Card */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-3xl p-7 sm:p-10 border ${
                  isEvents
                    ? "bg-[#121212] border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                    : "bg-[#FAF7F2] border-[#E5DDD0] shadow-[0_20px_50px_rgba(20,20,20,0.06)]"
                }`}
              >
                <h2
                  className={`text-xl sm:text-2xl font-bold mb-6 ${
                    isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                  }`}
                >
                  Write us a message
                </h2>

                {status === "success" ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-emerald-500 mx-auto" />
                    <h3 className={`text-lg font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
                      Message Sent!
                    </h3>
                    <p className={`text-sm max-w-sm mx-auto ${isEvents ? "text-[#9CA3AF]" : "text-[#5E574D]"}`}>
                      Thank you for reaching out. Your message is ready in WhatsApp so you can send it directly to our team.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      {lastWhatsappUrl && (
                        <a
                          href={lastWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#25D366] text-black hover:bg-[#22c35e] transition-colors"
                        >
                          Open WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className={`px-6 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          isEvents
                            ? "bg-[#C8A25D] text-black hover:bg-[#DFB873]"
                            : "bg-[#0B0B0B] text-white hover:bg-[#262626]"
                        }`}
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className={`block text-xs font-semibold mb-1.5 ${
                          isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                        }`}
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
                        className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none transition-colors ${
                          isEvents
                            ? "bg-[#1A1A1A] text-[#ECE5D8] placeholder:text-[#6B7280] border-white/10 focus:border-[#C8A25D]"
                            : "bg-[#EAE2D6] text-[#141414] placeholder:text-[#8E867B] border-transparent focus:border-[#C8A25D] focus:bg-white"
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className={`block text-xs font-semibold mb-1.5 ${
                            isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                          }`}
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
                          className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none transition-colors ${
                            isEvents
                              ? "bg-[#1A1A1A] text-[#ECE5D8] placeholder:text-[#6B7280] border-white/10 focus:border-[#C8A25D]"
                              : "bg-[#EAE2D6] text-[#141414] placeholder:text-[#8E867B] border-transparent focus:border-[#C8A25D] focus:bg-white"
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className={`block text-xs font-semibold mb-1.5 ${
                            isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                          }`}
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
                          className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none transition-colors ${
                            isEvents
                              ? "bg-[#1A1A1A] text-[#ECE5D8] placeholder:text-[#6B7280] border-white/10 focus:border-[#C8A25D]"
                              : "bg-[#EAE2D6] text-[#141414] placeholder:text-[#8E867B] border-transparent focus:border-[#C8A25D] focus:bg-white"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="relative" ref={serviceDropdownRef}>
                      <label
                        className={`block text-xs font-semibold mb-1.5 ${
                          isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                        }`}
                      >
                        Service category *
                      </label>
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={serviceMenuOpen}
                        onClick={() => setServiceMenuOpen((prev) => !prev)}
                        className={`w-full rounded-xl px-4 py-3 text-left text-sm border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isEvents
                            ? serviceMenuOpen
                              ? "bg-[#1F1F1F] border-[#C8A25D] shadow-[0_0_0_3px_rgba(200,162,93,0.18)]"
                              : "bg-[#1A1A1A] border-white/10 hover:border-white/25"
                            : serviceMenuOpen
                            ? "bg-white border-[#C8A25D] shadow-[0_0_0_3px_rgba(200,162,93,0.18)]"
                            : "bg-[#EAE2D6] border-transparent hover:bg-[#E4DACB]"
                        }`}
                      >
                        {selectedServiceObj ? (
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                isEvents
                                  ? "bg-[#C8A25D] text-black"
                                  : "bg-[#141414] text-[#C8A25D]"
                              }`}
                            >
                              <selectedServiceObj.icon className="w-3.5 h-3.5" />
                            </span>
                            <span
                              className={`truncate font-semibold ${
                                isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                              }`}
                            >
                              {selectedServiceObj.label}
                            </span>
                          </span>
                        ) : formData.service ? (
                          <span
                            className={`truncate font-semibold ${
                              isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                            }`}
                          >
                            {formData.service}
                          </span>
                        ) : (
                          <span className={isEvents ? "text-[#6B7280]" : "text-[#8E867B]"}>
                            {isEvents
                              ? "Choose an event service..."
                              : "Choose an IT or digital service..."}
                          </span>
                        )}
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            serviceMenuOpen
                              ? "rotate-180 text-[#C8A25D]"
                              : isEvents
                              ? "text-[#9CA3AF]"
                              : "text-[#5E574D]"
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {serviceMenuOpen && (
                          <motion.div
                            role="listbox"
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                            className={`absolute left-0 right-0 z-30 mt-2 rounded-2xl border p-2 space-y-1 max-h-72 overflow-y-auto ${
                              isEvents
                                ? "bg-[#161616] border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                                : "bg-[#FAF7F2] border-[#DFD5C5] shadow-[0_24px_60px_rgba(20,20,20,0.16)]"
                            }`}
                          >
                            {categories.map((cat) => {
                              const Icon = cat.icon;
                              const isSelected =
                                formData.service === cat.value ||
                                formData.service === cat.label;
                              return (
                                <button
                                  key={cat.value}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setFormData((prev) => ({
                                      ...prev,
                                      service: cat.value,
                                    }));
                                    setServiceMenuOpen(false);
                                    if (errorMsg) setErrorMsg("");
                                  }}
                                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                                    isEvents
                                      ? isSelected
                                        ? "bg-[#C8A25D] text-black shadow-sm"
                                        : "hover:bg-white/5 text-[#ECE5D8]"
                                      : isSelected
                                      ? "bg-[#141414] text-white shadow-sm"
                                      : "hover:bg-[#EFE7DA] text-[#141414]"
                                  }`}
                                >
                                  <span
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                      isEvents
                                        ? isSelected
                                          ? "bg-black text-[#C8A25D]"
                                          : "bg-white/10 text-[#C8A25D]"
                                        : isSelected
                                        ? "bg-[#C8A25D] text-[#141414]"
                                        : "bg-[#EAE2D6] text-[#9C7741]"
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs sm:text-sm font-semibold leading-tight">
                                      {cat.label}
                                    </div>
                                    <div
                                      className={`text-[11px] truncate mt-0.5 ${
                                        isEvents
                                          ? isSelected
                                            ? "text-black/75"
                                            : "text-[#9CA3AF]"
                                          : isSelected
                                          ? "text-white/70"
                                          : "text-[#787066]"
                                      }`}
                                    >
                                      {cat.subtitle}
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <span
                                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                        isEvents
                                          ? "bg-black text-[#C8A25D]"
                                          : "bg-[#C8A25D] text-[#141414]"
                                      }`}
                                    >
                                      <Check className="w-3 h-3 stroke-[3]" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className={`block text-xs font-semibold mb-1.5 ${
                          isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
                        }`}
                      >
                        Project / brief talk *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={
                          isEvents
                            ? "Share your event date, venue, guest count, or questions..."
                            : "Share your website, app, timeline, or project goals..."
                        }
                        className={`w-full rounded-xl px-4 py-3 text-sm border focus:outline-none transition-colors resize-none ${
                          isEvents
                            ? "bg-[#1A1A1A] text-[#ECE5D8] placeholder:text-[#6B7280] border-white/10 focus:border-[#C8A25D]"
                            : "bg-[#EAE2D6] text-[#141414] placeholder:text-[#8E867B] border-transparent focus:border-[#C8A25D] focus:bg-white"
                        }`}
                      />
                    </div>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        className={`w-4 h-4 rounded-full cursor-pointer ${
                          isEvents ? "accent-[#C8A25D]" : "accent-[#141414]"
                        }`}
                      />
                      <span className={`text-xs ${isEvents ? "text-[#9CA3AF]" : "text-[#5E574D]"}`}>
                        I agree to the Privacy Policy
                      </span>
                    </label>

                    {errorMsg && (
                      <div
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                          isEvents
                            ? "bg-red-950/60 border-red-500/40 text-red-200"
                            : "bg-red-50 border-red-200 text-red-700"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          {errorMsg}
                        </span>
                        {status === "error" && (
                          <a
                            href={buildWhatsAppInquiryUrl(COMPANY_PROFILE.contact.phone, {
                              name: formData.name.trim(),
                              email: formData.email,
                              phone: formData.phone,
                              service: formData.service,
                              message: formData.message,
                              division: isEvents ? "Events" : "IT & Digital",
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
                      className={`w-full mt-2 py-3.5 px-6 rounded-full text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer ${
                        isEvents
                          ? "bg-[#C8A25D] text-black hover:bg-[#DFB873]"
                          : "bg-[#0B0B0B] text-white hover:bg-[#242424]"
                      }`}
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

      {/* MIDDLE SECTION: Radial Arc of Tilted Event Cards + Central 4.1 Rating & CTA (Events Only) */}
      {isEvents && (
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden bg-[#050505] text-[#ECE5D8]">
        <div className="site-container relative">
          {/* Desktop Radial Arc */}
          <div className="hidden lg:block relative h-[290px] w-full max-w-5xl mx-auto pointer-events-none select-none">
            {ARC_CARDS.map((card, idx) => (
              <div
                key={idx}
                className={`absolute left-1/2 top-4 w-[138px] h-[148px] rounded-2xl overflow-hidden border-2 ${
                  isEvents
                    ? "border-[#C8A25D]/40 bg-[#121212] shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
                    : "border-white bg-[#EDE6DC] shadow-[0_14px_34px_rgba(20,20,20,0.16)]"
                }`}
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
                className={`w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-2xl overflow-hidden shadow-md border-2 ${
                  isEvents ? "border-[#C8A25D]/40" : "border-white"
                }`}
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

          {/* Central 4.1 Rating + Heading + Pill CTA */}
          <div className="relative z-10 max-w-xl mx-auto text-center lg:-mt-16">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(4)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#F5B335] text-[#F5B335]"
                />
              ))}
              <Star className="w-4 h-4 text-[#F5B335]/40" />
            </div>
            <p className={`text-xs font-bold ${isEvents ? "text-[#ECE5D8]" : "text-[#141414]"}`}>
              4.1 ratings
            </p>
            <p className={`text-[11px] mb-6 ${isEvents ? "text-[#9CA3AF]" : "text-[#787066]"}`}>
              Trusted by 1,000+ families &amp; enterprises
            </p>

            <h2
              className={`text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] ${
                isEvents ? "text-[#ECE5D8]" : "text-[#141414]"
              }`}
            >
              {isEvents ? "Ready to Plan" : "Ready to Build"}
              <span className="block font-serif italic font-normal mt-1">
                {isEvents ? "Your Next Event?" : "Your Next Project?"}
              </span>
            </h2>

            <p
              className={`mt-4 text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${
                isEvents ? "text-[#9CA3AF]" : "text-[#5E574D]"
              }`}
            >
              {isEvents
                ? "Partner with Sunshine for seamless celebrations, corporate galas, catering, and photography from start to finish."
                : "Partner with Sunshine for scalable web platforms, mobile apps, digital marketing, and brand experiences."}
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                to={isEvents ? "/events" : "/it"}
                className={`inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-lg ${
                  isEvents
                    ? "bg-[#C8A25D] text-black hover:bg-[#DFB873]"
                    : "bg-[#0B0B0B] text-white hover:bg-[#242424]"
                }`}
              >
                <span>{isEvents ? "Explore Our Events" : "Explore IT Services"}</span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    isEvents ? "bg-black/15" : "bg-[#2A2A2A]"
                  }`}
                >
                  <ArrowRight className={`w-3.5 h-3.5 ${isEvents ? "text-black" : "text-white"}`} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
