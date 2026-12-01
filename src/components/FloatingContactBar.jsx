import { Phone, MessageCircle } from "lucide-react";
import { COMPANY_PROFILE } from "../content/company";

/**
 * FloatingContactBar
 * Pinned right-edge Phone & WhatsApp quick-action buttons matching the reference layout.
 */
export default function FloatingContactBar() {
  const cleanPhone = COMPANY_PROFILE.contact.phone.replace(/\D/g, "");
  const telHref = `tel:${COMPANY_PROFILE.contact.phone.replace(/\s+/g, "")}`;
  const waHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        "Hello Sunshine Corporate Team, I would like to enquire about your services."
      )}`
    : "";

  return (
    <div
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col shadow-lg rounded-l-lg overflow-hidden border border-r-0 border-gray-200 bg-white"
      aria-label="Quick Contact Actions"
    >
      <a
        href={telHref}
        aria-label="Call Sunshine Corporate"
        title={`Call ${COMPANY_PROFILE.contact.phone}`}
        className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors border-b border-gray-200"
      >
        <Phone className="w-4 h-4" />
      </a>
      {waHref && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-[#16A34A] hover:bg-[#16A34A] hover:text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}
