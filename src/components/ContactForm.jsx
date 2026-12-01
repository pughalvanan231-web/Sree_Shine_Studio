import { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Mail,
} from "lucide-react";
import { COMPANY_PROFILE } from "../content/company";
import {
  submitInquiry,
  buildWhatsAppInquiryUrl,
} from "../utils/inquiryService";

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

export default function ContactForm({ initialService = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: initialService || "",
    budget: "",
    eventDate: "",
    guestCount: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your full name.";
    if (!formData.email.trim()) {
      errs.email = "Please provide your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      errs.phone = "Please provide a contact phone number.";
    }
    if (!formData.service) {
      errs.service = "Please select a service category.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please share a brief summary (at least 10 characters).";
    }
    if (!formData.consent) {
      errs.consent = "Please confirm consent so our team can respond.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    setStatusMessage("");

    const result = await submitInquiry(formData);
    if (result.ok) {
      setStatus("success");
      setStatusMessage(
        "Your proposal request has been submitted. Our team will review your requirements and respond shortly."
      );
    } else if (result.unconfigured) {
      setStatus("unconfigured");
      setStatusMessage(result.error);
    } else {
      setStatus("error");
      setStatusMessage(result.error);
    }
  };

  const whatsappUrl = buildWhatsAppInquiryUrl(
    COMPANY_PROFILE.contact.phone,
    formData
  );

  const isEventOrCatering =
    formData.service.toLowerCase().includes("event") ||
    formData.service.toLowerCase().includes("catering") ||
    formData.service.toLowerCase().includes("a-to-z");

  if (status === "success") {
    return (
      <div className="bg-[#1E293B] text-white p-8 sm:p-10 rounded-2xl border border-[#334155] text-center space-y-4">
        <div className="w-14 h-14 bg-[#2563EB]/20 text-[#60A5FA] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-white">
          Proposal Request Submitted
        </h3>
        <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-md mx-auto leading-relaxed">
          {statusMessage}
        </p>
        <button
          type="button"
          onClick={() => {
            setFormData({
              name: "",
              company: "",
              email: "",
              phone: "",
              service: "",
              budget: "",
              eventDate: "",
              guestCount: "",
              message: "",
              consent: false,
            });
            setStatus("idle");
          }}
          className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-full transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#1E293B] text-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-[#334155]">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Send Us an Inquiry
          </h2>
          <p className="text-xs text-[#94A3B8]">Fields marked * are required.</p>
        </div>

        {(status === "unconfigured" || status === "error") && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[#0F172A] border border-[#F59E0B]/50 space-y-3"
          >
            <div className="flex items-start gap-2.5 text-xs text-[#CBD5E1]">
              <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F59E0B] text-[#090D16] text-xs font-bold hover:bg-[#D97706] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
              )}
              <a
                href={`mailto:${COMPANY_PROFILE.contact.email.replace(" [PLACEHOLDER]", "")}?subject=${encodeURIComponent(
                  `Proposal Request: ${formData.service || "Corporate Inquiry"}`
                )}&body=${encodeURIComponent(
                  `Name: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\n${formData.message}`
                )}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#334155] text-white text-xs font-semibold hover:bg-[#0F172A] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>Open Email Client</span>
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cf-name"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            />
            {errors.name && (
              <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-company"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Company Name
            </label>
            <input
              id="cf-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Organization"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cf-email"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Work Email *
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            />
            {errors.email && (
              <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-phone"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 00000"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            />
            {errors.phone && (
              <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cf-service"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Service Needed *
            </label>
            <select
              id="cf-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            >
              <option value="">Select a division...</option>
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="text-[11px] text-red-400 mt-1">{errors.service}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-budget"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Budget Range
            </label>
            <select
              id="cf-budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
            >
              <option value="">Optional...</option>
              {BUDGET_RANGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isEventOrCatering && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cf-eventDate"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
              >
                Target Event Date
              </label>
              <input
                id="cf-eventDate"
                name="eventDate"
                type="date"
                value={formData.eventDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
              />
            </div>

            <div>
              <label
                htmlFor="cf-guestCount"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
              >
                Estimated Guest Count
              </label>
              <input
                id="cf-guestCount"
                name="guestCount"
                type="number"
                min="1"
                value={formData.guestCount}
                onChange={handleChange}
                placeholder="e.g. 250"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="cf-message"
            className="block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5"
          >
            Project / Event Details *
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your event date, guest count, or IT project requirements..."
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#0F172A] border border-[#334155] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
          />
          {errors.message && (
            <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-xs text-[#CBD5E1] cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-0.5 accent-[#2563EB]"
            />
            <span>
              I agree to allow Sunshine Corporate to contact me regarding this inquiry. *
            </span>
          </label>
          {errors.consent && (
            <p className="text-[11px] text-red-400 mt-1">{errors.consent}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#D97706] text-white font-bold text-sm transition-opacity hover:opacity-95 disabled:opacity-60 inline-flex items-center justify-center gap-2"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Request</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
