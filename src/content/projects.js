/**
 * Sun Shine Studio - Event Management Gallery & Showcases Data
 * Strictly Event Management, Celebrations, Product Launches, and Catering & Hospitality.
 */
import WeddingCoverImg from "../assets/images/wedding-cover.jpg";
import ReceptionCoverImg from "../assets/images/reception-cover.jpg";

export const CATEGORIES = [
  { id: "all", label: "All Event Showcases" },
  { id: "events", label: "Corporate Events" },
  { id: "launches", label: "Product Launches" },
  { id: "celebrations", label: "Weddings & Celebrations" },
  { id: "catering", label: "Catering & Hospitality" },
];

export const PROJECTS = [
  {
    id: "royal-wedding-celebrations",
    slug: "royal-wedding-and-reception-showcase",
    title: "Weddings & Grand Receptions",
    category: "Weddings & Celebrations",
    categorySlug: "celebrations",
    featured: true,
    year: "2026",
    client: "Sunshine Event Management · Weddings & Receptions",
    tagline: "Traditional Muhurtham mandaps, grand reception stages, and warm family hospitality.",
    shortDescription: "End-to-end wedding, reception, destination wedding, and traditional ceremony orchestration.",
    heroImage: WeddingCoverImg,
    thumbnail: WeddingCoverImg,
    brief: "Deliver seamless traditional ceremonies and glamorous evening receptions with bespoke floral mandaps, lighting cues, and banana-leaf feasts.",
    approach: "We coordinate every ritual timeline, floral installation, acoustic setup, and multi-cuisine banquet so families can stay present in every moment.",
    deliverables: [
      "Custom Floral Mandaps & Couple Stage Design",
      "Destination Wedding Logistics & Guest Concierge",
      "Naming, Puberty, Baby Shower & Housewarming Decor",
      "Traditional Wedding Sadhya & Reception Buffets"
    ],
    outcome: "Memorable, stress-free celebrations executed with precision across Coimbatore, Tiruppur, and Erode.",
    gallery: [
      {
        url: WeddingCoverImg,
        alt: "Traditional Muhurtham wedding ceremony",
        caption: "Traditional Muhurtham ceremony orchestration."
      },
      {
        url: ReceptionCoverImg,
        alt: "Grand wedding reception evening",
        caption: "Illuminated reception stage and celebratory couple entry."
      }
    ]
  },
  {
    id: "solstice-gala",
    slug: "solstice-brand-gala-production",
    title: "The Solstice Gala",
    category: "Corporate Events",
    categorySlug: "events",
    featured: true,
    year: "2026",
    client: "Sunshine Event Management · Corporate Gala",
    tagline: "Atmospheric scenography, custom light sculptures, and full event production for 300 guests.",
    shortDescription: "Holistic event spatial design, stage lighting, and gala evening hospitality.",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop",
    brief: "Curate a multisensory evening celebrating a major milestone with amber lighting, custom stage backdrops, and memorable guest touchpoints.",
    approach: "Conceived a visual motif centered on warm golden lighting and dynamic stage cues paired with curated banquet dining.",
    deliverables: [
      "Stage Scenography & Ambient Lighting",
      "Interactive Photo Wall & Guest Journey",
      "MC Hosting & Live Entertainment",
      "Multi-Course Gala Banquet Service"
    ],
    outcome: "An enchanting evening that left delegates and VIP guests captivated.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop",
        alt: "Gala dinner table setting with warm candlelight",
        caption: "Bespoke tablescapes with warm candlelight."
      },
      {
        url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1400&auto=format&fit=crop",
        alt: "Stage lighting and ambient chandeliers",
        caption: "Warm golden glow illuminating the central ballroom stage."
      }
    ]
  },
  {
    id: "apex-launch-reveal",
    slug: "enterprise-product-launch-concept",
    title: "Enterprise Product Reveal",
    category: "Product Launches",
    categorySlug: "launches",
    featured: true,
    year: "2026",
    client: "Sunshine Event Management · Product Launch",
    tagline: "Synchronized stage lighting, reveal choreography, and VIP press reception.",
    shortDescription: "Turnkey product launch production combining dramatic stage reveals and VIP hospitality.",
    heroImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
    brief: "Deliver an integrated product launch combining stage reveal mechanics, synchronized AV cues, and VIP press dining.",
    approach: "Unified LED stage backdrops with timed lighting cues and red-carpet VIP hosting.",
    deliverables: [
      "Stage Reveal Choreography & Lighting",
      "LED Backdrop & Auditorium AV Setup",
      "VIP Lounge & Cocktail Hospitality"
    ],
    outcome: "High-impact product unveiling executed on schedule.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        alt: "Illuminated stage production for a product reveal",
        caption: "Synchronized stage reveal lighting."
      },
      {
        url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80",
        alt: "Live event lighting beams",
        caption: "Atmospheric lighting cues for keynote reveal."
      }
    ]
  },
  {
    id: "festive-celebration-concept",
    slug: "office-festive-celebration-concept",
    title: "Festive & Milestone Galas",
    category: "Weddings & Celebrations",
    categorySlug: "celebrations",
    featured: false,
    year: "2026",
    client: "Sunshine Event Management · Celebrations",
    tagline: "Thematic decor, cultural engagement, and celebratory dining.",
    shortDescription: "Vibrant birthday, anniversary, festive, and annual recognition celebrations.",
    heroImage: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1400&q=80",
    thumbnail: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80",
    brief: "Create an uplifting celebration for milestone birthdays, anniversaries, Diwali, Pongal, or Annual Day galas.",
    approach: "Combined thematic stage installations with interactive MC-led entertainment and festive catering.",
    deliverables: [
      "Thematic Stage & Balloon/Floral Decor",
      "MC-Led Engagement & Cultural Programs",
      "Traditional Festive Sweets & Dining"
    ],
    outcome: "High-engagement celebrations tailored to every guest age group.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
        alt: "Warm festive celebration lights",
        caption: "Warm celebratory ambiance."
      }
    ]
  },
  {
    id: "culinary-hospitality-concept",
    slug: "corporate-catering-hospitality-concept",
    title: "Executive Buffet & Live Counters",
    category: "Catering & Hospitality",
    categorySlug: "catering",
    featured: false,
    year: "2026",
    client: "Sunshine Event Management · Catering & Hospitality",
    tagline: "Multi-cuisine event buffets, live counters, and uniformed service.",
    shortDescription: "Hygienic wedding feasts, conference dining, refreshments, and gala banquet hospitality.",
    heroImage: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80",
    thumbnail: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80",
    brief: "Deliver high-throughput event buffet service and interactive live culinary counters.",
    approach: "Dual-sided buffet layouts paired with segregated Veg/Non-Veg counters and uniformed stewards.",
    deliverables: [
      "Multi-Cuisine Buffet & Sadhya Presentation",
      "Live Chaat, Dosa & Grill Counters",
      "Welcome Drinks & Executive Coffee Breaks"
    ],
    outcome: "Punctual, hygienic culinary hospitality for events of every scale.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
        alt: "Event catering buffet setup",
        caption: "Structured buffet presentation."
      },
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
        alt: "Plated gourmet event dining",
        caption: "Executive gala dining service."
      }
    ]
  }
];
