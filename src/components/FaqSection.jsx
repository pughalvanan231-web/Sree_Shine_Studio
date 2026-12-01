import { useState } from "react";
import { ChevronDown } from "lucide-react";

const ALL_FAQS = [
  {
    category: "Events",
    question: "What types of corporate events does Sunshine Corporate organize?",
    answer:
      "We manage conferences, seminars, dealer meets, product launches, annual day & award nights, team-building outings, and in-office festive celebrations.",
  },
  {
    category: "Catering",
    question: "Can catering and hospitality be bundled with our corporate event?",
    answer:
      "Yes. Our A-to-Z Catering & Hospitality division handles multi-cuisine buffets, welcome drinks, tea/coffee breaks, live food counters, gala dinners, and traditional banana-leaf virundhu.",
  },
  {
    category: "IT Services",
    question: "What IT development and support services do you provide?",
    answer:
      "We build corporate websites, Android & iOS mobile apps, e-commerce storefronts, custom enterprise & event registration portals, and provide ongoing cloud maintenance & SSL support.",
  },
  {
    category: "Digital Marketing",
    question: "How do your digital marketing services support corporate launches?",
    answer:
      "We run pre-event teaser campaigns, SEO, social media management, Google & Meta ads, and post-event B2B lead-generation funnels.",
  },
  {
    category: "Branding",
    question: "Do you handle corporate branding, pitch decks, and brochures?",
    answer:
      "Yes. Our Creative Studio designs logo systems, brand guidelines, UI/UX interfaces, corporate brochures, and executive presentation decks.",
  },
  {
    category: "Visual Merchandising",
    question: "What does your Visual Merchandising division cover?",
    answer:
      "We design retail displays, seasonal window displays, trade exhibition stalls, showroom branding, architectural signage, and point-of-sale displays.",
  },
];

export default function FaqSection({ title = "Frequently Asked Questions" }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="site-container max-w-4xl">
        <div className="mb-10 space-y-2">
          <span className="corp-tag-blue">Clarity &amp; Governance</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            {title}
          </h2>
        </div>

        <div className="space-y-3">
          {ALL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-xl bg-white border border-[#E2E8F0] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#2563EB] font-bold block">
                      {faq.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#0F172A] block">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#2563EB]" : "text-[#475569]"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-2 border-t border-[#E2E8F0] text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
