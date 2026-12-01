/**
 * Centralized Business Divisions Data
 * Covers all 5 core divisions from the PPT & HTML reference:
 * A. Corporate Event Management
 * B. Corporate Catering & Hospitality
 * C. Corporate IT Services
 * D. Digital & Creative Services
 * E. Visual Merchandising
 */

export const DIVISIONS = {
  events: {
    id: "events",
    slug: "/corporate-events",
    badge: "Division A · Event Management",
    accent: "gold",
    title: "Corporate Event Management",
    subtitle:
      "From high-stakes boardroom summits to vibrant festive celebrations, we craft turnkey corporate experiences that inspire teams and impress stakeholders.",
    items: [
      {
        id: "conferences",
        code: "01",
        title: "Conferences & Seminars",
        summary:
          "Seamless execution of business meetings, dealer meets, industry summits, and partner gatherings.",
        highlights: [
          "Hotel/auditorium booking, custom stage backdrops & podium branding",
          "High-definition LED walls, sound systems & multi-camera live streaming",
          "Online registration portals, QR badge printing & helpdesk hospitality",
        ],
      },
      {
        id: "product-launches",
        code: "02",
        title: "Product Launches & Brand Reveals",
        summary:
          "Grand unveiling events designed to generate media buzz and captivate your target audience.",
        highlights: [
          "Dramatic unveiling concepts, synchronized lighting & stage effects",
          "3D product reveal videos, motion graphics & LED screen animations",
          "Press, media & influencer coordination with VIP lounge hospitality",
        ],
      },
      {
        id: "annual-day",
        code: "03",
        title: "Annual Day & Award Nights",
        summary:
          "Glamorous company milestone celebrations and employee recognition ceremonies.",
        highlights: [
          "Red carpet entrance arches, photo walls & themed table centerpieces",
          "Custom-engraved crystal/metal trophies, mementos & gift hampers",
          "Professional MCs, live entertainment, candid photography & gala feasts",
        ],
      },
      {
        id: "team-building",
        code: "04",
        title: "Team Building & Corporate Outings",
        summary:
          "Energizing one-day picnics, curated resort stays, and collaborative team-building programs.",
        highlights: [
          "Resort bookings, luxury bus travel logistics & outdoor adventure setups",
          "Structured ice-breakers & team challenges with energetic facilitators",
          "All-day breakfast, lunch & evening refreshments tailored to team size",
        ],
      },
      {
        id: "festive",
        code: "05",
        title: "Office Festive Celebrations",
        summary:
          "Vibrant in-office thematic decorations, cultural programs, and interactive employee activities.",
        highlights: [
          "Complete office transformation for Diwali, Pongal, Christmas, New Year & Ayudha Pooja",
          "Women's Day & milestone engagement activities",
          "Traditional festive treats & curated dining experiences",
        ],
      },
    ],
  },

  catering: {
    id: "catering",
    slug: "/catering-hospitality",
    badge: "Division B · A-to-Z Hospitality",
    accent: "gold",
    title: "Corporate Catering & Hospitality",
    subtitle:
      "Hygienic, multi-cuisine corporate dining and uniformed hospitality service tailored for conferences, launches, outings, and festive celebrations.",
    items: [
      {
        id: "multi-cuisine",
        code: "01",
        title: "Multi-Cuisine Catering",
        summary:
          "Authentic South Indian, North Indian, Continental, and Chinese menus with Veg & Non-Veg options.",
      },
      {
        id: "refreshments",
        code: "02",
        title: "Welcome Drinks, Tea & Coffee Breaks",
        summary:
          "Refreshing welcome beverages and energizing high-tea coffee breaks for conferences and seminars.",
      },
      {
        id: "dining",
        code: "03",
        title: "Corporate Breakfast, Lunches & Gala Dinners",
        summary:
          "Executive working lunches, all-day outing meals, and grand multi-course banquet dinners.",
      },
      {
        id: "live-counters",
        code: "04",
        title: "Live Food Counters & Festive Catering",
        summary:
          "Interactive chaat, dosa, pasta, grill, and dessert counters alongside traditional banana-leaf virundhu.",
      },
      {
        id: "hospitality",
        code: "05",
        title: "Corporate Dining & Hospitality",
        summary:
          "Strict food safety standards, uniformed service staff, and seamless VIP dining management.",
      },
    ],
  },

  it: {
    id: "it",
    slug: "/it-services",
    badge: "Division C · Technology Studio",
    accent: "tech",
    title: "Corporate IT Services",
    subtitle:
      "Reliable, scalable digital engineering built to power enterprise operations, customer engagement, and online commerce.",
    items: [
      {
        id: "web-development",
        code: "</>",
        title: "Web Development",
        summary:
          "Fast, mobile-responsive, SEO-ready corporate websites, landing pages, and custom web architectures.",
      },
      {
        id: "mobile-apps",
        code: "APP",
        title: "Mobile Application Development",
        summary:
          "User-friendly Android and iOS applications tailored for customer engagement and internal operations.",
      },
      {
        id: "ecommerce",
        code: "EC",
        title: "E-Commerce Development",
        summary:
          "Complete online storefronts with product catalogs, secure payment gateways, and order tracking.",
      },
      {
        id: "enterprise-portals",
        code: "ERP",
        title: "Enterprise Portals",
        summary:
          "Custom business portals, delegate registration platforms, and QR check-in workflows.",
      },
      {
        id: "cloud-support",
        code: "OPS",
        title: "Maintenance & Cloud Support",
        summary:
          "Reliable hosting, SSL security, speed optimization, and ongoing technical support.",
      },
    ],
  },

  digital: {
    id: "digital",
    slug: "/creative-digital",
    badge: "Division D · Digital & Brand Studio",
    accent: "tech",
    title: "Digital & Creative Services",
    subtitle:
      "Performance marketing, intuitive product design, and cohesive corporate branding crafted to convert attention into measurable growth.",
    items: [
      {
        id: "digital-marketing",
        code: "%",
        title: "Digital Marketing, SEO & Paid Ads",
        summary:
          "Data-driven SEO, Google & Meta advertising campaigns engineered for measurable ROI.",
      },
      {
        id: "lead-generation",
        code: "B2B",
        title: "Social Media Management & B2B Lead Generation",
        summary:
          "Consistent social presence and conversion-focused lead-generation funnels.",
      },
      {
        id: "ui-ux-branding",
        code: "UI",
        title: "UI/UX, Graphic Design & Corporate Branding",
        summary:
          "Intuitive app/web interfaces, brand logos, identity systems, and visual guidelines.",
      },
      {
        id: "collateral",
        code: "DECK",
        title: "Brochure & Presentation Design",
        summary:
          "Corporate brochures, executive pitch decks, social creatives, and event collaterals.",
      },
    ],
  },

  visualMerchandising: {
    id: "visualMerchandising",
    slug: "/visual-merchandising",
    badge: "Division E · Spatial & Retail Branding",
    accent: "gold",
    title: "Visual Merchandising",
    subtitle:
      "Eye-catching retail environments, exhibition stalls, and showroom branding designed to maximize customer engagement.",
    items: [
      {
        id: "retail-displays",
        code: "01",
        title: "Retail & Window Displays",
        summary:
          "Strategic product placement, seasonal window setups, and atmospheric retail storytelling.",
      },
      {
        id: "exhibition-stalls",
        code: "02",
        title: "Exhibition Stalls & Trade Booths",
        summary:
          "High-impact trade expo booths, large-format graphics, and interactive product stations.",
      },
      {
        id: "showroom-signage",
        code: "03",
        title: "Showroom Branding, Signage & POS",
        summary:
          "Showroom layouts, custom signage, and point-of-sale branding across retail footprints.",
      },
    ],
  },
};

/**
 * Editable Metrics Placeholders
 * Marked explicitly as placeholders until verified company figures are provided.
 */
export const METRICS_PLACEHOLDERS = [
  { label: "Corporate Events Executed", value: "[PLACEHOLDER]" },
  { label: "Web, App & Design Projects", value: "[PLACEHOLDER]" },
  { label: "Enterprise Clients Served", value: "[PLACEHOLDER]" },
  { label: "Service Coverage", value: "Coimbatore · Tiruppur · Erode" },
];

export const CORPORATE_FAQS = [
  {
    question: "How does the A-to-Z single-window model work?",
    answer:
      "Instead of coordinating separate event planners, caterers, web developers, and ad agencies, you work with one dedicated team covering pre-event digital buzz, on-ground event & catering execution, and post-event digital marketing.",
  },
  {
    question: "Which regions do you serve?",
    answer:
      "We serve businesses, industries, and institutions across Coimbatore, Tiruppur, Erode, and Tamil Nadu.",
  },
  {
    question: "Can we engage Sunshine Corporate exclusively for IT or exclusively for Events?",
    answer:
      "Yes. You can partner with us for a single division—such as Web & App Development, Digital Marketing, Visual Merchandising, or Corporate Catering—or combine divisions for turnkey execution.",
  },
  {
    question: "How do we request a tailored proposal?",
    answer:
      "Use our Contact page to share your event date, expected guest count, or IT/branding scope. [PLACEHOLDER: Insert exact SLA / response window].",
  },
];
