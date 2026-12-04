/**
 * Centralized Enterprise Service Catalog (Phase 3)
 * Every division and individual service has:
 * - Unique route path (/division/service-slug)
 * - Division accent ("gold" | "tech") and layoutVariant ("editorial" | "tech" | "showcase")
 * - Topic-matched heroImage & gallery from MEDIA_MANIFEST
 * - Service-specific deliverables, components, process, FAQs, and relatedSlugs
 * No completed client projects are invented.
 */

import { MEDIA_MANIFEST } from "./mediaManifest.js";
import {
  DIGITAL_MARKETING_DRIVE_VIDEOS,
  VIDEO_EDITING_DRIVE_VIDEOS,
} from "./driveGallery.js";

export const DIVISION_META = {
  "corporate-events": {
    key: "events",
    basePath: "/corporate-events",
    label: "Corporate Event Management",
    badge: "Division A · Event Management",
    accent: "gold",
    layoutVariant: "editorial",
    description:
      "Turnkey corporate event planning, stage fabrication, AV production, and delegate hospitality across Coimbatore, Tiruppur, Erode, and Tamil Nadu.",
  },
  "catering-hospitality": {
    key: "catering",
    basePath: "/catering-hospitality",
    label: "Catering & Hospitality",
    badge: "Division B · A-to-Z Hospitality",
    accent: "gold",
    layoutVariant: "editorial",
    description:
      "Hygienic multi-cuisine corporate catering, live food counters, welcome refreshments, and executive banquet dining under strict safety standards.",
  },
  "it-services": {
    key: "it",
    basePath: "/it-services",
    label: "Corporate IT Services",
    badge: "Division C · Technology Studio",
    accent: "tech",
    layoutVariant: "tech",
    description:
      "Custom web development, Android & iOS mobile apps, e-commerce storefronts, enterprise portals, and cloud maintenance built for measurable ROI.",
  },
  "creative-digital": {
    key: "digital",
    basePath: "/creative-digital",
    label: "Digital & Creative Services",
    badge: "Division D · Digital & Brand Studio",
    accent: "tech",
    layoutVariant: "tech",
    description:
      "Data-driven digital marketing, SEO, paid advertising, UI/UX design, corporate branding, and executive presentation collateral.",
  },
  "visual-merchandising": {
    key: "visualMerchandising",
    basePath: "/visual-merchandising",
    label: "Visual Merchandising",
    badge: "Division E · Spatial & Retail Branding",
    accent: "gold",
    layoutVariant: "showcase",
    description:
      "Retail displays, illuminated window setups, trade exhibition stalls, showroom branding, signage, and point-of-sale brand experiences.",
  },
};

export const SERVICE_CATALOG = [
  // ========================
  // A. CORPORATE EVENT MANAGEMENT (5)
  // ========================
  {
    division: "corporate-events",
    slug: "conferences-seminars",
    title: "Conferences & Seminars",
    headline: "Precision-Run Conferences, Seminars & Dealer Meets",
    summary:
      "Seamless execution of business meetings, industry summits, and partner gatherings with full AV setup, stage production, and delegate hospitality.",
    heroImage: MEDIA_MANIFEST.corporateEvents.conferences,
    gallery: [
      MEDIA_MANIFEST.corporateEvents.conferences,
      MEDIA_MANIFEST.corporateEvents.conferencesAudience,
      MEDIA_MANIFEST.catering.coffeeBreak,
    ],
    deliverables: [
      "Hotel or auditorium sourcing & floorplan seating layouts",
      "Custom stage backdrop, podium branding & directional signage",
      "HD LED walls, wireless audio systems & multi-camera live streaming",
      "Online delegate registration portal, QR badge printing & welcome kits",
      "Welcome refreshments, high-tea breaks & executive buffet lunches",
    ],
    components: [
      { title: "Venue & Stage Production", detail: "End-to-end venue coordination, custom stage fabrication, and acoustic setup." },
      { title: "Audio-Visual & LED", detail: "High-definition LED walls, stage monitors, and crystal-clear sound engineering." },
      { title: "Delegate Tech & Check-In", detail: "In-house registration portals, instant QR badges, and reception helpdesk." },
      { title: "Conference Catering", detail: "Timed tea/coffee breaks and executive dining aligned to your agenda." },
    ],
    process: [
      { step: "01", title: "Venue & Agenda Mapping", detail: "Align capacity, seating format, and AV technical riders." },
      { step: "02", title: "Registration & Pre-Event Buzz", detail: "Launch delegate portal, QR ticketing, and speaker announcements." },
      { step: "03", title: "Stage & AV Rehearsal", detail: "On-site fabrication, LED calibration, and sound checks prior to doors open." },
      { step: "04", title: "Live Execution & Hospitality", detail: "Seamless show-calling, check-in desk, and catering service." },
    ],
    faqs: [
      {
        question: "Do you handle delegate registration and QR check-ins in-house?",
        answer: "Yes. Our IT division builds custom registration portals and QR badge workflows integrated directly with our on-ground helpdesk.",
      },
      {
        question: "Can you manage multi-city dealer meets across Tamil Nadu?",
        answer: "Yes. We execute conferences and dealer meets across Coimbatore, Tiruppur, Erode, and wider Tamil Nadu.",
      },
    ],
    relatedSlugs: ["product-launches", "corporate-catering", "annual-day-award-nights"],
  },
  {
    division: "corporate-events",
    slug: "product-launches",
    title: "Product Launches & Brand Reveals",
    headline: "High-Impact Product Launches Designed to Captivate",
    summary:
      "Grand unveiling events for new products or brand announcements—combining dramatic stage reveals, 3D launch media, press hosting, and gala hospitality.",
    heroImage: MEDIA_MANIFEST.corporateEvents.productLaunches,
    gallery: [
      MEDIA_MANIFEST.corporateEvents.productLaunches,
      MEDIA_MANIFEST.corporateEvents.stageLighting,
      MEDIA_MANIFEST.catering.galaDining,
    ],
    deliverables: [
      "Dramatic product unveiling mechanisms & synchronized lighting cues",
      "3D teaser videos, motion graphics & LED screen reveal animations",
      "Press, media & influencer coordination with red-carpet photo booths",
      "VIP lounge hospitality, mocktail bars & celebratory gala dining",
    ],
    components: [
      { title: "Reveal Choreography", detail: "Synchronized lighting, audio drops, and custom stage reveal mechanics." },
      { title: "3D & Motion Media", detail: "In-house teaser reels, product reveal films, and stage backdrop animations." },
      { title: "Media & VIP Hosting", detail: "Dedicated press kits, photo moments, and curated VIP reception." },
      { title: "Post-Launch Digital Push", detail: "Social media amplification and landing pages to capture launch demand." },
    ],
    process: [
      { step: "01", title: "Reveal Concept", detail: "Define the hero product story and dramatic unveiling moment." },
      { step: "02", title: "Teaser Campaign", detail: "Produce countdown visuals, invites, and RSVP microsites." },
      { step: "03", title: "Show Production", detail: "Rigging, lighting programming, and AV cue rehearsals." },
      { step: "04", title: "Launch & Amplification", detail: "Execute live reveal and distribute highlight reels." },
    ],
    faqs: [
      {
        question: "Can you produce the 3D product reveal video as well as the physical stage?",
        answer: "Yes. Our Creative & Digital studio produces the launch films and LED animations in sync with our stage production team.",
      },
    ],
    relatedSlugs: ["conferences-seminars", "corporate-gala-dining", "corporate-catering"],
  },
  {
    division: "corporate-events",
    slug: "annual-day-award-nights",
    title: "Annual Day & Award Nights",
    headline: "Memorable Annual Days & Employee Recognition Galas",
    summary:
      "Glamorous company milestone celebrations and award ceremonies complete with red-carpet themes, engraved trophies, entertainment, and banquet dining.",
    heroImage: MEDIA_MANIFEST.corporateEvents.annualDay,
    gallery: [
      MEDIA_MANIFEST.corporateEvents.annualDay,
      MEDIA_MANIFEST.corporateEvents.awardCeremony,
      MEDIA_MANIFEST.catering.buffet,
    ],
    deliverables: [
      "Red-carpet entrance arches, custom photo walls & ambient hall lighting",
      "Custom-engraved crystal/metal trophies, certificates & gift hampers",
      "Professional MCs, live music bands, dance troupes & engagement games",
      "Candid photography, highlight video reels & multi-course gala dinner",
    ],
    components: [
      { title: "Theme & Red Carpet Decor", detail: "Cohesive visual theming from entrance arch to table centerpieces." },
      { title: "Awards & Mementos", detail: "Bespoke trophy sourcing, engraving, and employee appreciation kits." },
      { title: "Entertainment & Anchoring", detail: "Curated MCs, cultural acts, and live performances." },
      { title: "Banquet & Media Coverage", detail: "Gala dinner service alongside full photo and video documentation." },
    ],
    process: [
      { step: "01", title: "Theme Selection", detail: "Establish award categories, dress code, and stage aesthetic." },
      { step: "02", title: "Talent & Trophy Prep", detail: "Book MCs/performers and finalize engraved award inventory." },
      { step: "03", title: "Venue Transformation", detail: "Install red carpet, photo walls, lighting, and sound." },
      { step: "04", title: "Gala Night Execution", detail: "Manage run-of-show, award handoffs, and banquet dining." },
    ],
    faqs: [
      {
        question: "Do you handle end-to-end entertainment and MC booking?",
        answer: "Yes, we source and manage professional anchors, live bands, DJs, and cultural performers aligned to your company culture.",
      },
    ],
    relatedSlugs: ["catering-hospitality-services", "event-photography-videography", "conferences-seminars"],
  },
  {
    division: "corporate-events",
    slug: "catering-hospitality-services",
    title: "Catering & Hospitality",
    headline: "A-to-Z Multi-Cuisine Catering, Live Counters & Gala Service",
    summary:
      "Hygienic, multi-cuisine catering for weddings, receptions, and corporate events—featuring South & North Indian feasts, live food counters, and uniformed hospitality.",
    heroImage: MEDIA_MANIFEST.catering.buffet,
    gallery: [
      MEDIA_MANIFEST.catering.buffet,
      MEDIA_MANIFEST.catering.liveCounters,
      MEDIA_MANIFEST.catering.galaDining,
    ],
    deliverables: [
      "South Indian, North Indian, Continental & Chinese custom menus",
      "Traditional banana-leaf sadhya & virundhu wedding feasts",
      "Live chaat, dosa, grill, mocktail & artisanal dessert stations",
      "Uniformed hospitality crew, buffet styling & strict hygiene standards",
    ],
    components: [
      { title: "Curated Event Menus", detail: "Tailored veg and non-veg spreads crafted for any guest count." },
      { title: "Live Culinary Counters", detail: "Interactive chef stations serving fresh dishes on site." },
      { title: "Guest Hospitality", detail: "Trained service staff managing welcome drinks, dining & VIP tables." },
    ],
    process: [
      { step: "01", title: "Menu & Guest Tasting", detail: "Select cuisines, dietary preferences, and course flow." },
      { step: "02", title: "Kitchen & Hygiene Prep", detail: "Source fresh ingredients and schedule prep timelines." },
      { step: "03", title: "Buffet & Counter Setup", detail: "Stage chafing dishes, live stations, and dining zones." },
      { step: "04", title: "Full Dining Service", detail: "Deliver seamless hospitality and spotless post-event wrap-up." },
    ],
    faqs: [
      {
        question: "Do you handle both traditional banana-leaf dining and modern buffets?",
        answer: "Yes, we manage traditional sit-down banana-leaf feasts as well as multi-cuisine buffets and live food counters.",
      },
    ],
    relatedSlugs: ["corporate-catering", "event-photography-videography", "annual-day-award-nights"],
  },
  {
    division: "corporate-events",
    slug: "event-photography-videography",
    title: "Event Photography & Videography",
    headline: "Candid Photography, 4K Cinema Films & Live Event Coverage",
    summary:
      "Cinematic wedding, celebration, and corporate event photography—capturing candid moments, drone aerials, 4K highlight reels, and instant press-ready galleries.",
    heroImage: {
      src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
      alt: "Professional event photography and cinema camera coverage",
      objectPosition: "center center",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
        alt: "Professional event photography and cinema camera coverage",
        objectPosition: "center center",
      },
      MEDIA_MANIFEST.corporateEvents.productLaunches,
      MEDIA_MANIFEST.corporateEvents.awardCeremony,
    ],
    deliverables: [
      "Candid & traditional photography teams with multi-camera setups",
      "4K cinematic highlight films, teasers & full-length coverage",
      "Drone aerial videography & live LED wall camera feeds",
      "Same-day preview selects, curated albums & cloud gallery delivery",
    ],
    components: [
      { title: "Candid & Stage Stills", detail: "Dedicated photographers covering rituals, guests, and stage highlights." },
      { title: "4K Cinema & Drone", detail: "Stabilized gimbal, cinema lenses, and licensed aerial coverage." },
      { title: "Fast Post-Production", detail: "Color-graded photos, highlight reels, and bespoke print albums." },
    ],
    process: [
      { step: "01", title: "Shot-List & Schedule", detail: "Map key rituals, VIP moments, and venue lighting conditions." },
      { step: "02", title: "Crew & Gear Deployment", detail: "Assign candid, traditional, and cinema operators on site." },
      { step: "03", title: "Live & Dual Backup", detail: "Capture every moment with dual-card redundancy and live selects." },
      { step: "04", title: "Edit & Gallery Delivery", detail: "Deliver color-graded digital galleries, reels, and albums." },
    ],
    faqs: [
      {
        question: "Do you provide same-day photos for social media or press releases?",
        answer: "Yes, we deliver curated high-resolution preview images on the same day for corporate launches and milestone events.",
      },
    ],
    relatedSlugs: ["catering-hospitality-services", "product-launches", "annual-day-award-nights"],
  },
  {
    division: "corporate-events",
    slug: "a-z-events",
    title: "A-Z Events",
    headline: "Complete A-Z Wedding, Cultural & Celebration Management",
    summary:
      "End-to-end event coordination covering decor, flowers, lighting, catering, photography, traditional music, guest hospitality, return gifts, and live streaming.",
    heroImage: MEDIA_MANIFEST.corporateEvents.stageLighting,
    gallery: [
      MEDIA_MANIFEST.corporateEvents.stageLighting,
      MEDIA_MANIFEST.corporateEvents.awardCeremony,
      MEDIA_MANIFEST.catering.galaDining,
    ],
    deliverables: [
      "Decoration",
      "Flowers & Wedding Garlands ",
      "Home Lights & Panthal",
      "Catering",
      "Buffet stall",
      "Photography",
      "DJ & Audio Setups",
      "Vehicle Arrangements",
      "Mehandi",
      "Makeup & Jewels",
      "Nadaswaram & Thavil",
      "Seer Plates & Pooja Items",
      "Invitation & E-Invitation",
      "Welcome Girls (if needed)",
      "Return Gifts",
      "Valet Parking & Security",
      "Kids Entertainment: Cartoon / Toy Entertainment",
      "Room Bookings for Guests",
      "LED Screen & Live Streaming",
    ],
    components: [
      { title: "Decor, Flowers & Lighting", detail: "Stage decoration, fresh flowers & malai, and home lights & panthal setups." },
      { title: "Catering, Buffet & Photography", detail: "Full-service catering, live buffet stalls, and candid & traditional photography." },
      { title: "Music, Rituals & Styling", detail: "Nadaswaram & Thavil, DJ & audio setups, mehandi, makeup & jewels, and seer plates & pooja items." },
      { title: "Hospitality, Logistics & Tech", detail: "Invitations & e-invitations, welcome girls, return gifts, vehicle & room bookings, valet & security, kids entertainment, and LED screen & live streaming." },
    ],
    process: [
      { step: "01", title: "A-Z Requirement Checklist", detail: "Select the exact services needed across decor, rituals, catering, and logistics." },
      { step: "02", title: "Vendor & Schedule Alignment", detail: "Coordinate timings for panthal, flowers, nadaswaram, makeup, and catering." },
      { step: "03", title: "Venue & Guest Readiness", detail: "Prepare stage decor, buffet stalls, valet parking, guest rooms, and LED feeds." },
      { step: "04", title: "Full-Day Execution", detail: "On-site coordinators manage every detail from welcome to return gifts." },
    ],
    faqs: [
      {
        question: "Can we customize and pick only specific services from the A-Z list?",
        answer: "Yes. You can book the complete A-Z package or choose individual services like decoration, catering, photography, or hospitality.",
      },
    ],
    relatedSlugs: ["event-photography-videography", "catering-hospitality-services", "annual-day-award-nights"],
  },

  // ========================
  // B. CATERING & HOSPITALITY (7)
  // ========================
  {
    division: "catering-hospitality",
    slug: "corporate-catering",
    title: "Corporate Catering",
    headline: "End-to-End Corporate Catering Built for Scale & Hygiene",
    summary:
      "Reliable, hygienic catering for conferences, office milestones, client visits, and multi-day corporate programs with uniformed service staff.",
    heroImage: MEDIA_MANIFEST.catering.buffet,
    gallery: [
      MEDIA_MANIFEST.catering.buffet,
      MEDIA_MANIFEST.catering.multiCuisine,
      MEDIA_MANIFEST.catering.coffeeBreak,
    ],
    deliverables: [
      "Customized menus tailored to guest count, dietary preferences & budget",
      "Strict food safety, hygiene protocols & uniformed hospitality staff",
      "Complete chafing dishes, tableware, linen & serving setup",
      "Timely setup and discreet post-service clearance",
    ],
    components: [
      { title: "Menu Engineering", detail: "Balanced corporate menus covering Veg, Non-Veg, and dietary needs." },
      { title: "Hygiene & Safety", detail: "Fresh ingredient sourcing and temperature-controlled transport." },
      { title: "Uniformed Service", detail: "Trained stewards ensuring smooth queue flow and VIP table service." },
    ],
    process: [
      { step: "01", title: "Headcount & Dietary Brief", detail: "Confirm guest count, timings, and cuisine preferences." },
      { step: "02", title: "Menu Curation", detail: "Finalize tasting-ready menu options and service format." },
      { step: "03", title: "Kitchen & Logistics Prep", detail: "Prepare fresh dishes and stage dining counters on-site." },
      { step: "04", title: "Service & Clearance", detail: "Deliver punctual hospitality and clean breakdown." },
    ],
    faqs: [
      {
        question: "Can catering be bundled with our conference or annual day?",
        answer: "Yes. Bundling catering with our Event Management division gives you a single point of contact and synchronized meal breaks.",
      },
    ],
    relatedSlugs: ["multi-cuisine-catering", "buffet-and-dining", "conferences-seminars"],
  },
  {
    division: "catering-hospitality",
    slug: "multi-cuisine-catering",
    title: "Multi-Cuisine Catering",
    headline: "Authentic South Indian, North Indian, Continental & Chinese Menus",
    summary:
      "Diverse, crowd-pleasing menus crafted by specialized culinary teams—offering both vegetarian and non-vegetarian spreads for corporate audiences.",
    heroImage: MEDIA_MANIFEST.catering.multiCuisine,
    gallery: [
      MEDIA_MANIFEST.catering.multiCuisine,
      MEDIA_MANIFEST.catering.galaDining,
      MEDIA_MANIFEST.catering.buffet,
    ],
    deliverables: [
      "South Indian, North Indian, Continental & Chinese menu tracks",
      "Dedicated Vegetarian and Non-Vegetarian preparation & serving lines",
      "Signature starters, main courses, artisanal breads & desserts",
    ],
    components: [
      { title: "Regional Authenticity", detail: "Traditional South & North Indian specialties alongside global favorites." },
      { title: "Segregated Counters", detail: "Clear Veg & Non-Veg counter labeling for guest comfort." },
      { title: "Custom Spice Profiles", detail: "Balanced flavors suited to diverse corporate guest profiles." },
    ],
    process: [
      { step: "01", title: "Cuisine Selection", detail: "Choose single or multi-cuisine combinations." },
      { step: "02", title: "Portion & Flow Planning", detail: "Design counter layouts to eliminate wait times." },
      { step: "03", title: "Fresh Preparation", detail: "Cook with verified ingredients under strict hygiene." },
      { step: "04", title: "Curated Presentation", detail: "Serve hot dishes with attentive replenishment." },
    ],
    faqs: [
      {
        question: "Do you provide separate Veg and Non-Veg serving counters?",
        answer: "Yes, we maintain clearly separated preparation and serving stations for vegetarian and non-vegetarian guests.",
      },
    ],
    relatedSlugs: ["corporate-catering", "live-food-counters", "corporate-gala-dining"],
  },
  {
    division: "catering-hospitality",
    slug: "buffet-and-dining",
    title: "Buffet & Dining",
    headline: "Executive Corporate Breakfasts, Working Lunches & Buffets",
    summary:
      "Structured buffet layouts and executive dining setups designed for fast, comfortable service during tight conference schedules.",
    heroImage: MEDIA_MANIFEST.catering.buffet,
    gallery: [
      MEDIA_MANIFEST.catering.buffet,
      MEDIA_MANIFEST.catering.galaDining,
      MEDIA_MANIFEST.catering.refreshments,
    ],
    deliverables: [
      "Executive working lunches, breakfast spreads & multi-bay buffets",
      "High-throughput dual-sided buffet stations to prevent queues",
      "Clean linen, warmers, cutlery & table service",
    ],
    components: [
      { title: "Dual-Sided Layouts", detail: "Optimized traffic flow for large delegate lunches." },
      { title: "Executive Boxed or Plated", detail: "Boardroom-ready dining formats when schedules are tight." },
      { title: "Continuous Replenishment", detail: "Dedicated kitchen runners keeping every dish fresh." },
    ],
    process: [
      { step: "01", title: "Schedule Alignment", detail: "Match dining windows to conference or office breaks." },
      { step: "02", title: "Floorplan Setup", detail: "Position buffet islands for smooth entry and exit." },
      { step: "03", title: "Precision Service", detail: "Open counters on the dot with uniformed staff." },
      { step: "04", title: "Swift Reset", detail: "Clear dining zones before afternoon sessions resume." },
    ],
    faqs: [
      {
        question: "How do you prevent long buffet queues for large conferences?",
        answer: "We deploy multiple dual-sided buffet islands and dedicated beverage stations based on total delegate count.",
      },
    ],
    relatedSlugs: ["corporate-catering", "tea-coffee-refreshments", "conferences-seminars"],
  },
  {
    division: "catering-hospitality",
    slug: "live-food-counters",
    title: "Live Food Counters",
    headline: "Interactive Live Counters That Elevate Guest Engagement",
    summary:
      "Chef-manned live stations serving hot chaat, dosa, pasta, grills, and fresh desserts—adding energy and theater to corporate evenings.",
    heroImage: MEDIA_MANIFEST.catering.liveCounters,
    gallery: [
      MEDIA_MANIFEST.catering.liveCounters,
      MEDIA_MANIFEST.catering.multiCuisine,
      MEDIA_MANIFEST.catering.buffet,
    ],
    deliverables: [
      "Live chaat, South Indian dosa/appam, pasta, grill & dessert counters",
      "Experienced chefs preparing customized portions to order",
      "Branded counter facades matching your event theme",
    ],
    components: [
      { title: "Culinary Theater", detail: "Freshly cooked-to-order dishes that draw guests together." },
      { title: "Custom Stations", detail: "Mix-and-match savory, grill, and dessert live bars." },
      { title: "Safety & Ventilation", detail: "Safe induction/equipment setups approved for indoor and outdoor venues." },
    ],
    process: [
      { step: "01", title: "Station Mix", detail: "Select live counters that complement your main buffet." },
      { step: "02", title: "Counter Branding", detail: "Dress stations to match your corporate or festive theme." },
      { step: "03", title: "Live Preparation", detail: "Chefs serve fresh, hot portions throughout the event." },
      { step: "04", title: "Clean Breakdown", detail: "Safe equipment shutdown and station clearance." },
    ],
    faqs: [
      {
        question: "Are live counters suitable for indoor hotel ballrooms?",
        answer: "Yes, we use venue-compliant induction and smokeless setups tailored for indoor banquet halls.",
      },
    ],
    relatedSlugs: ["corporate-gala-dining", "multi-cuisine-catering", "annual-day-award-nights"],
  },
  {
    division: "catering-hospitality",
    slug: "tea-coffee-refreshments",
    title: "Tea, Coffee & Refreshments",
    headline: "Welcome Drinks, Morning Brews & Energizing High-Tea Breaks",
    summary:
      "Crisp, punctual refreshment service featuring welcome mocktails, filter coffee, masala chai, and freshly baked snacks for seminars and boardrooms.",
    heroImage: MEDIA_MANIFEST.catering.coffeeBreak,
    gallery: [
      MEDIA_MANIFEST.catering.coffeeBreak,
      MEDIA_MANIFEST.catering.refreshments,
      MEDIA_MANIFEST.catering.buffet,
    ],
    deliverables: [
      "Welcome drinks & infused water stations at registration desks",
      "South Indian filter coffee, masala tea, green tea & assorted beverages",
      "Fresh savory & sweet high-tea snacks for mid-session breaks",
    ],
    components: [
      { title: "Welcome Hospitality", detail: "Immediate refreshment as delegates check in." },
      { title: "Session Break Timing", detail: "Hot tea, coffee, and snacks staged 10 minutes before break bells." },
      { title: "Boardroom Trays", detail: "Discreet service for executive meetings and workshops." },
    ],
    process: [
      { step: "01", title: "Break Schedule", detail: "Map morning, afternoon, and welcome refreshment slots." },
      { step: "02", title: "Snack Pairing", detail: "Select light savory, bakery, and healthy snack mixes." },
      { step: "03", title: "Hot Service", detail: "Brew fresh filter coffee and tea on-site." },
      { step: "04", title: "Quiet Reset", detail: "Refresh cups and clear trays between sessions." },
    ],
    faqs: [
      {
        question: "Can you run continuous tea and coffee stations all day?",
        answer: "Yes, we can staff continuous beverage stations alongside scheduled high-tea snack breaks.",
      },
    ],
    relatedSlugs: ["conferences-seminars", "buffet-and-dining", "corporate-catering"],
  },
  {
    division: "catering-hospitality",
    slug: "corporate-gala-dining",
    title: "Corporate Gala Dining",
    headline: "Elevated Banquet Dining & VIP Hospitality for Milestone Nights",
    summary:
      "Multi-course gala dinners, curated mocktail bars, and attentive table service crafted for Annual Days, Award Nights, and Product Launches.",
    heroImage: MEDIA_MANIFEST.catering.galaDining,
    gallery: [
      MEDIA_MANIFEST.catering.galaDining,
      MEDIA_MANIFEST.catering.liveCounters,
      MEDIA_MANIFEST.corporateEvents.annualDay,
    ],
    deliverables: [
      "Curated mocktail bars, gourmet appetizers & passed canapés",
      "Grand multi-course banquet dinner service",
      "Dedicated VIP table service for leadership, speakers & press",
    ],
    components: [
      { title: "Reception & Mocktails", detail: "Passed starters and signature zero-proof beverage bars." },
      { title: "VIP Table Service", detail: "Dedicated stewards assigned to leadership and guest tables." },
      { title: "Dessert & Finale", detail: "Curated dessert spreads to close the celebration." },
    ],
    process: [
      { step: "01", title: "Gala Menu Design", detail: "Craft reception appetizers, mains, and dessert courses." },
      { step: "02", title: "Table & Bar Layout", detail: "Coordinate seating chart with VIP service lanes." },
      { step: "03", title: "Timed Courses", detail: "Sync food service with stage award segments." },
      { step: "04", title: "White-Glove Service", detail: "Ensure seamless hospitality until the final toast." },
    ],
    faqs: [
      {
        question: "Can dinner service be timed around our award ceremony?",
        answer: "Yes, our catering captains coordinate directly with our stage show-caller so appetizers and dinner align with your program.",
      },
    ],
    relatedSlugs: ["annual-day-award-nights", "product-launches", "live-food-counters"],
  },
  {
    division: "catering-hospitality",
    slug: "festive-traditional-catering",
    title: "Festive & Traditional Catering",
    headline: "Traditional Banana-Leaf Virundhu & Festive Office Feasts",
    summary:
      "Authentic traditional meals, festive sweets, and cultural dining experiences tailored for Pongal, Diwali, Ayudha Pooja, and Onam celebrations.",
    heroImage: MEDIA_MANIFEST.catering.multiCuisine,
    gallery: [
      MEDIA_MANIFEST.catering.multiCuisine,
      MEDIA_MANIFEST.corporateEvents.festiveDiwali,
      MEDIA_MANIFEST.catering.refreshments,
    ],
    deliverables: [
      "Traditional banana-leaf virundhu service with authentic regional courses",
      "Festive sweet hampers, payasam counters & traditional snacks",
      "Seamless office cafeteria or outdoor pandal dining setup",
    ],
    components: [
      { title: "Authentic Virundhu", detail: "Full traditional leaf service with classic Tamil Nadu festive dishes." },
      { title: "Festive Sweet Hampers", detail: "Custom-packaged corporate sweet boxes for employee gifting." },
      { title: "Flexible Venues", detail: "Served cleanly in office cafeterias, terraces, or banquet halls." },
    ],
    process: [
      { step: "01", title: "Festival Menu Selection", detail: "Choose traditional leaf virundhu or festive buffet." },
      { step: "02", title: "Seating & Leaf Prep", detail: "Arrange dining tables, banana leaves, and service lanes." },
      { step: "03", title: "Traditional Service", detail: "Serve authentic courses hot in proper sequence." },
      { step: "04", title: "Clean Restoration", detail: "Eco-friendly leaf disposal and cafeteria cleanup." },
    ],
    faqs: [
      {
        question: "Can you serve a traditional banana-leaf virundhu inside our office?",
        answer: "Yes, we set up clean, organized leaf-dining rows inside office cafeterias or covered spaces for teams of any size.",
      },
    ],
    relatedSlugs: ["office-festive-celebrations", "corporate-catering", "multi-cuisine-catering"],
  },

  // ========================
  // C. CORPORATE IT SERVICES (5)
  // ========================
  {
    division: "it-services",
    slug: "web-development",
    title: "Web Development",
    headline: "Fast, Mobile-Responsive, SEO-Ready Corporate Websites",
    summary:
      "Custom corporate websites, campaign landing pages, and high-performance web applications engineered for speed, accessibility, and conversion.",
    heroImage: MEDIA_MANIFEST.itDigital.webDevelopment,
    gallery: [
      MEDIA_MANIFEST.itDigital.webDevelopment,
      MEDIA_MANIFEST.itDigital.codeEngineering,
      MEDIA_MANIFEST.itDigital.uiUxDesign,
    ],
    showcaseVideos: [
      {
        id: "web-dev-recording",
        name: "Website Showcase Recording",
        localVideoUrl: "/videos/Screen%20Recording%202026-12-04%20112205.mp4",
      },
    ],
    deliverables: [
      "Custom responsive corporate website built on modern React / web stacks",
      "SEO-ready semantic HTML, metadata, and Open Graph structure",
      "Fast page loads, mobile-first layouts & SSL-ready deployment",
      "Contact forms, lead capture & analytics integration",
    ],
    components: [
      { title: "Frontend Architecture", detail: "Clean, modular React & Tailwind CSS components with zero bloat." },
      { title: "Technical SEO", detail: "Proper heading hierarchy, canonical URLs, and fast Core Web Vitals." },
      { title: "Conversion Pathways", detail: "Clear CTAs, inquiry forms, and service discovery flows." },
    ],
    process: [
      { step: "01", title: "Information Architecture", detail: "Structure pages, navigation, and conversion goals." },
      { step: "02", title: "UI/UX & Copy Alignment", detail: "Design responsive wireframes and brand-aligned copy." },
      { step: "03", title: "Engineering & QA", detail: "Build, optimize assets, and test across desktop and mobile." },
      { step: "04", title: "Launch & Support", detail: "Deploy to production with monitoring and updates." },
    ],
    faqs: [
      {
        question: "Do you build custom websites or rely on generic templates?",
        answer: "We engineer custom, responsive websites tailored to your brand identity, service structure, and performance goals.",
      },
    ],
    relatedSlugs: ["mobile-app-development", "e-commerce-development", "search-engine-optimization"],
  },
  {
    division: "it-services",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    headline: "User-Friendly Android & iOS Apps for Customers & Teams",
    summary:
      "Custom mobile applications built for customer engagement, event companion experiences, and streamlined internal business operations.",
    heroImage: MEDIA_MANIFEST.itDigital.mobileApps,
    gallery: [
      MEDIA_MANIFEST.itDigital.mobileApps,
      MEDIA_MANIFEST.itDigital.uiUxDesign,
      MEDIA_MANIFEST.itDigital.codeEngineering,
    ],
    deliverables: [
      "Cross-platform or native Android & iOS mobile applications",
      "Intuitive mobile UI/UX flows, push notifications & secure auth",
      "API integration with existing business backends or portals",
      "App Store & Google Play release readiness",
    ],
    components: [
      { title: "Mobile UI/UX", detail: "Thumb-friendly navigation and clean responsive screen states." },
      { title: "Reliable APIs", detail: "Structured data sync, offline resilience, and secure authentication." },
      { title: "Release Management", detail: "Testing across devices and guided store deployment." },
    ],
    process: [
      { step: "01", title: "Feature Scoping", detail: "Define user roles, core workflows, and platform targets." },
      { step: "02", title: "Interactive Prototype", detail: "Validate mobile screens and user journeys before coding." },
      { step: "03", title: "App Engineering", detail: "Build frontend screens, backend APIs, and push workflows." },
      { step: "04", title: "Store Launch", detail: "QA testing, store submission, and post-launch updates." },
    ],
    faqs: [
      {
        question: "Can you build companion apps for large corporate conferences?",
        answer: "Yes, we build attendee schedule, QR badge, and live engagement apps integrated with our Event Management division.",
      },
    ],
    relatedSlugs: ["web-development", "enterprise-portals", "ui-ux-design"],
  },
  {
    division: "it-services",
    slug: "e-commerce-development",
    title: "E-Commerce Development",
    headline: "Complete Online Storefronts Built for Smooth Checkout",
    summary:
      "Scalable e-commerce platforms featuring structured product catalogs, secure payment gateways, order tracking, and mobile-first shopping.",
    heroImage: MEDIA_MANIFEST.itDigital.ecommerce,
    gallery: [
      MEDIA_MANIFEST.itDigital.ecommerce,
      MEDIA_MANIFEST.itDigital.webDevelopment,
      MEDIA_MANIFEST.itDigital.digitalMarketing,
    ],
    deliverables: [
      "Structured product catalog, variant filters & search",
      "Secure payment gateway integration & order confirmation flows",
      "Customer accounts, order tracking & inventory management",
      "Mobile-optimized cart & checkout experience",
    ],
    components: [
      { title: "Storefront UX", detail: "Fast product discovery, clear pricing, and frictionless cart flows." },
      { title: "Payment & Security", detail: "SSL encryption and trusted payment gateway integrations." },
      { title: "Growth Readiness", detail: "SEO-friendly product pages and ad pixel tracking." },
    ],
    process: [
      { step: "01", title: "Catalog Architecture", detail: "Organize categories, SKUs, shipping rules, and taxes." },
      { step: "02", title: "Storefront Design", detail: "Design conversion-focused product and checkout pages." },
      { step: "03", title: "Gateway & Testing", detail: "Integrate payments and test end-to-end order lifecycles." },
      { step: "04", title: "Go-Live & Marketing", detail: "Launch store and connect SEO/Meta/Google campaigns." },
    ],
    faqs: [
      {
        question: "Can you integrate Indian payment gateways and shipping workflows?",
        answer: "Yes, we configure secure payment gateways, order notifications, and catalog management tailored to your operations.",
      },
    ],
    relatedSlugs: ["web-development", "google-meta-advertising", "maintenance-cloud-support"],
  },
  {
    division: "it-services",
    slug: "enterprise-portals",
    title: "Enterprise Portals",
    headline: "Custom Business Portals, Registration Systems & Workflows",
    summary:
      "Secure internal and partner-facing web portals—including dealer portals, event registration hubs, and QR check-in dashboards.",
    heroImage: MEDIA_MANIFEST.itDigital.enterprisePortal,
    gallery: [
      MEDIA_MANIFEST.itDigital.enterprisePortal,
      MEDIA_MANIFEST.itDigital.codeEngineering,
      MEDIA_MANIFEST.corporateEvents.conferences,
    ],
    deliverables: [
      "Role-based access control for employees, dealers, or delegates",
      "Custom event registration, QR badge generation & attendance tracking",
      "Operational dashboards, reporting exports & document repositories",
    ],
    components: [
      { title: "Role-Based Access", detail: "Clean permission boundaries for admins, staff, and partners." },
      { title: "Event & Dealer Portals", detail: "Purpose-built portals for multi-city dealer meets and summits." },
      { title: "Data & Reporting", detail: "Real-time visibility into registrations, inquiries, and operations." },
    ],
    process: [
      { step: "01", title: "Workflow Audit", detail: "Map manual spreadsheets or bottlenecks into structured portal flows." },
      { step: "02", title: "Data & Auth Design", detail: "Define user roles, schemas, and security controls." },
      { step: "03", title: "Portal Build", detail: "Develop clean, fast web dashboards and export tools." },
      { step: "04", title: "Rollout & Training", detail: "Onboard teams and provide ongoing maintenance." },
    ],
    faqs: [
      {
        question: "Can you build a custom registration portal for our annual conference?",
        answer: "Yes, we build branded registration portals with automated email confirmations and QR check-in badges.",
      },
    ],
    relatedSlugs: ["web-development", "ui-ux-design", "maintenance-cloud-support"],
  },
  {
    division: "it-services",
    slug: "maintenance-cloud-support",
    title: "Maintenance & Cloud Support",
    headline: "Reliable Hosting, SSL Security & Ongoing Technical Care",
    summary:
      "Proactive website and application maintenance, cloud hosting management, SSL security, speed optimization, and dependable technical support.",
    heroImage: MEDIA_MANIFEST.itDigital.cloudSupport,
    gallery: [
      MEDIA_MANIFEST.itDigital.cloudSupport,
      MEDIA_MANIFEST.itDigital.codeEngineering,
      MEDIA_MANIFEST.itDigital.webDevelopment,
    ],
    deliverables: [
      "Cloud hosting setup, domain/DNS management & SSL certificates",
      "Regular dependency updates, backups & uptime monitoring",
      "Performance tuning, image optimization & bug resolution",
    ],
    components: [
      { title: "Security & SSL", detail: "HTTPS enforcement, security patches, and routine backups." },
      { title: "Speed Optimization", detail: "Asset compression, caching, and Core Web Vitals tuning." },
      { title: "Dedicated Support", detail: "Responsive content updates and technical troubleshooting." },
    ],
    process: [
      { step: "01", title: "Site Audit", detail: "Review hosting, SSL, speed, and dependency health." },
      { step: "02", title: "Hardening & Backups", detail: "Configure automated backups and monitoring alerts." },
      { step: "03", title: "Ongoing Updates", detail: "Apply security patches and requested content updates." },
      { step: "04", title: "Monthly Health Check", detail: "Verify uptime, load speed, and form delivery." },
    ],
    faqs: [
      {
        question: "Do you maintain websites built previously by other teams?",
        answer: "Yes, we audit existing codebases or hosting environments and establish a clean maintenance and backup plan.",
      },
    ],
    relatedSlugs: ["web-development", "enterprise-portals", "e-commerce-development"],
  },

  // ========================
  // D. DIGITAL & CREATIVE SERVICES (9)
  // ========================
  {
    division: "creative-digital",
    slug: "digital-marketing",
    title: "Digital Marketing",
    headline: "Integrated Digital Marketing Built for Measurable Growth",
    summary:
      "Full-funnel digital marketing combining SEO, social media, paid advertising, and event buzz campaigns to turn visibility into qualified leads.",
    heroImage: MEDIA_MANIFEST.itDigital.digitalMarketing,
    gallery: [
      MEDIA_MANIFEST.itDigital.digitalMarketing,
      MEDIA_MANIFEST.itDigital.socialMedia,
      MEDIA_MANIFEST.itDigital.brochureDesign,
    ],
    showcaseVideos: DIGITAL_MARKETING_DRIVE_VIDEOS,
    deliverables: [
      "Channel strategy across Search, Social, and Paid Media",
      "Pre-event & post-event digital campaign execution",
      "Landing page alignment & conversion tracking",
      "Clear monthly performance reporting",
    ],
    components: [
      { title: "Campaign Strategy", detail: "Audience targeting aligned to B2B and consumer goals." },
      { title: "Creative & Copy", detail: "Ad visuals, motion snippets, and conversion-focused messaging." },
      { title: "Analytics & Iteration", detail: "Ongoing optimization based on real lead and traffic data." },
    ],
    process: [
      { step: "01", title: "Audience & Goal Audit", detail: "Define target segments, offers, and conversion KPIs." },
      { step: "02", title: "Funnel & Asset Build", detail: "Prepare landing pages, creatives, and tracking." },
      { step: "03", title: "Multi-Channel Launch", detail: "Activate search, social, and ad campaigns." },
      { step: "04", title: "Optimize & Scale", detail: "Refine targeting and budget toward top-performing channels." },
    ],
    faqs: [
      {
        question: "Can you run pre-event and post-event digital campaigns together?",
        answer: "Yes, that is core to our A-to-Z model—building buzz before the event and converting leads afterward.",
      },
    ],
    relatedSlugs: ["search-engine-optimization", "google-meta-advertising", "b2b-lead-generation"],
  },
  {
    division: "creative-digital",
    slug: "search-engine-optimization",
    title: "Search Engine Optimization",
    headline: "Technical & Content SEO That Earns Sustainable Organic Visibility",
    summary:
      "Data-driven on-page, technical, and local SEO structured to help corporate brands rank for high-intent regional and industry searches.",
    heroImage: MEDIA_MANIFEST.itDigital.seo,
    gallery: [
      MEDIA_MANIFEST.itDigital.digitalMarketing,
      MEDIA_MANIFEST.itDigital.webDevelopment,
      MEDIA_MANIFEST.itDigital.enterprisePortal,
    ],
    deliverables: [
      "Technical SEO audit, site speed & crawlability improvements",
      "Keyword mapping, metadata optimization & semantic heading structure",
      "Local SEO alignment for Coimbatore, Tiruppur, Erode & Tamil Nadu",
    ],
    components: [
      { title: "Technical Foundation", detail: "Clean URLs, canonical tags, sitemaps, and fast page loads." },
      { title: "On-Page Optimization", detail: "Structured titles, descriptions, alt text, and internal linking." },
      { title: "Regional Search", detail: "Visibility for service searches across key Tamil Nadu hubs." },
    ],
    process: [
      { step: "01", title: "Technical & Keyword Audit", detail: "Identify crawl issues and high-intent search terms." },
      { step: "02", title: "On-Page Architecture", detail: "Optimize service pages, headings, and internal links." },
      { step: "03", title: "Content & Local Signals", detail: "Align regional landing pages and structured metadata." },
      { step: "04", title: "Monitor & Refine", detail: "Track search impressions and refine priority pages." },
    ],
    faqs: [
      {
        question: "Do you build SEO directly into new websites?",
        answer: "Yes, every website we develop ships with clean semantic headings, metadata, canonical tags, and mobile performance.",
      },
    ],
    relatedSlugs: ["digital-marketing", "web-development", "b2b-lead-generation"],
  },
  {
    division: "creative-digital",
    slug: "social-media-management",
    title: "Social Media Management",
    headline: "Consistent Brand Storytelling Across LinkedIn, Instagram & Beyond",
    summary:
      "Cohesive visual feeds, corporate announcements, event coverage reels, and content calendars that strengthen brand authority.",
    heroImage: MEDIA_MANIFEST.itDigital.socialMedia,
    gallery: [
      MEDIA_MANIFEST.itDigital.socialMedia,
      MEDIA_MANIFEST.itDigital.graphicBranding,
      MEDIA_MANIFEST.corporateEvents.productLaunches,
    ],
    deliverables: [
      "Monthly content calendar & cohesive visual grid system",
      "Corporate graphics, carousels & short-form event highlight reels",
      "Platform-specific copywriting for LinkedIn, Instagram & Facebook",
    ],
    components: [
      { title: "Visual Cohesion", detail: "Brand-consistent templates and typography across every post." },
      { title: "Event & Launch Coverage", detail: "Real-time teasers, live stories, and post-event recaps." },
      { title: "Consistent Cadence", detail: "Planned publishing schedules aligned with business milestones." },
    ],
    process: [
      { step: "01", title: "Channel & Voice Audit", detail: "Align visual tone and content pillars." },
      { step: "02", title: "Calendar & Creative", detail: "Design monthly posts, carousels, and motion snippets." },
      { step: "03", title: "Approval & Scheduling", detail: "Review batch creatives and publish on schedule." },
      { step: "04", title: "Engagement Review", detail: "Track reach and refine top-performing formats." },
    ],
    faqs: [
      {
        question: "Do you create both static posts and short-form video reels?",
        answer: "Yes, we produce branded carousels, announcement graphics, and short-form motion reels.",
      },
    ],
    relatedSlugs: ["digital-marketing", "graphic-design", "google-meta-advertising"],
  },
  {
    division: "creative-digital",
    slug: "google-meta-advertising",
    title: "Google & Meta Advertising",
    headline: "Targeted Paid Campaigns Built for Qualified Inquiries",
    summary:
      "Performance-focused Google Search, Display, and Meta ad campaigns paired with dedicated landing pages to maximize return on ad spend.",
    heroImage: MEDIA_MANIFEST.itDigital.paidAds,
    gallery: [
      MEDIA_MANIFEST.itDigital.digitalMarketing,
      MEDIA_MANIFEST.itDigital.socialMedia,
      MEDIA_MANIFEST.itDigital.ecommerce,
    ],
    deliverables: [
      "Google Search & Meta ad campaign setup and audience segmentation",
      "High-converting ad creatives, headlines & A/B copy variations",
      "Conversion pixel setup & dedicated landing page alignment",
    ],
    components: [
      { title: "Intent & Audience Targeting", detail: "Reach active searchers on Google and decision-makers on Meta." },
      { title: "Ad Creative Production", detail: "Scroll-stopping graphics and clear value propositions." },
      { title: "Conversion Tracking", detail: "Measure form fills, calls, and cost per lead accurately." },
    ],
    process: [
      { step: "01", title: "Offer & Budget Plan", detail: "Define target geography, keywords, and ad spend." },
      { step: "02", title: "Creative & Pixel Setup", detail: "Build ad sets and verify conversion tracking." },
      { step: "03", title: "Launch & Monitor", detail: "Test ad variations and pause underperforming segments." },
      { step: "04", title: "Lead Reporting", detail: "Review cost-per-lead and scale winning campaigns." },
    ],
    faqs: [
      {
        question: "Do you design the landing pages for ad campaigns too?",
        answer: "Yes, our web and UI/UX teams build dedicated landing pages so ad traffic converts cleanly.",
      },
    ],
    relatedSlugs: ["b2b-lead-generation", "digital-marketing", "web-development"],
  },
  {
    division: "creative-digital",
    slug: "b2b-lead-generation",
    title: "B2B Lead Generation",
    headline: "Structured Digital Funnels for Enterprise & Industrial Buyers",
    summary:
      "Targeted B2B outreach, LinkedIn positioning, landing pages, and inquiry workflows designed to connect your sales team with decision-makers.",
    heroImage: MEDIA_MANIFEST.itDigital.b2bLeadGen,
    gallery: [
      MEDIA_MANIFEST.itDigital.enterprisePortal,
      MEDIA_MANIFEST.itDigital.digitalMarketing,
      MEDIA_MANIFEST.itDigital.brochureDesign,
    ],
    deliverables: [
      "B2B buyer persona mapping & targeted value propositions",
      "Conversion-focused service landing pages & quote request flows",
      "Search, LinkedIn & Meta lead-capture campaigns",
    ],
    components: [
      { title: "Decision-Maker Focus", detail: "Messaging tailored to procurement, HR, and leadership buyers." },
      { title: "Frictionless Inquiry", detail: "Structured forms capturing project scope and timelines." },
      { title: "Multi-Touch Follow-Up", detail: "Digital collateral and pitch decks supporting sales conversations." },
    ],
    process: [
      { step: "01", title: "ICP Definition", detail: "Identify target industries across Tamil Nadu and beyond." },
      { step: "02", title: "Funnel & Collateral", detail: "Align landing pages, brochures, and inquiry forms." },
      { step: "03", title: "Campaign Activation", detail: "Drive targeted traffic from search and social channels." },
      { step: "04", title: "Pipeline Review", detail: "Refine qualification questions and lead quality." },
    ],
    faqs: [
      {
        question: "How do you connect event leads with digital follow-up?",
        answer: "We capture attendee and booth inquiries digitally and route them into structured post-event email and ad follow-ups.",
      },
    ],
    relatedSlugs: ["google-meta-advertising", "digital-marketing", "presentation-brochure-design"],
  },
  {
    division: "creative-digital",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    headline: "Intuitive Digital Interfaces Designed for Clarity & Speed",
    summary:
      "User-centered wireframes, interactive prototypes, and scalable design systems for web applications, mobile apps, and enterprise portals.",
    heroImage: MEDIA_MANIFEST.itDigital.uiUxDesign,
    gallery: [
      MEDIA_MANIFEST.itDigital.uiUxDesign,
      MEDIA_MANIFEST.itDigital.mobileApps,
      MEDIA_MANIFEST.itDigital.webDevelopment,
    ],
    deliverables: [
      "User journey mapping, information architecture & wireframes",
      "High-fidelity responsive UI screens for desktop and mobile",
      "Reusable component libraries, typography & color tokens",
    ],
    components: [
      { title: "User Flow Architecture", detail: "Eliminate friction across navigation, forms, and checkouts." },
      { title: "Design Systems", detail: "Consistent spacing, contrast, and reusable UI components." },
      { title: "Developer Handoff", detail: "Clean specs ready for React, Android, and iOS engineering." },
    ],
    process: [
      { step: "01", title: "User Discovery", detail: "Understand user tasks, edge cases, and device contexts." },
      { step: "02", title: "Wireframing", detail: "Map screen layouts and hierarchy before visual styling." },
      { step: "03", title: "UI System & Prototype", detail: "Apply typography, contrast, and interactive states." },
      { step: "04", title: "Engineering Handoff", detail: "Collaborate with developers through QA." },
    ],
    faqs: [
      {
        question: "Can we engage you for UI/UX design before full development?",
        answer: "Yes, we deliver complete clickable prototypes and UI systems that your team or ours can build from.",
      },
    ],
    relatedSlugs: ["web-development", "mobile-app-development", "corporate-branding"],
  },
  {
    division: "creative-digital",
    slug: "graphic-design",
    title: "Graphic Design",
    headline: "Sharp Visual Communication for Digital, Print & Events",
    summary:
      "Social creatives, event backdrops, standees, packaging, and marketing collaterals crafted with disciplined typography and visual balance.",
    heroImage: MEDIA_MANIFEST.itDigital.graphicBranding,
    gallery: [
      MEDIA_MANIFEST.itDigital.graphicBranding,
      MEDIA_MANIFEST.itDigital.uiUxDesign,
      MEDIA_MANIFEST.itDigital.brochureDesign,
    ],
    deliverables: [
      "Event stage backdrops, standees, badges & directional signage art",
      "Social media campaign graphics, banners & digital ads",
      "Print-ready packaging, flyers & promotional collaterals",
    ],
    components: [
      { title: "Event Collaterals", detail: "Cohesive visual assets for conferences, launches, and galas." },
      { title: "Digital Creatives", detail: "High-clarity ad banners and social feed graphics." },
      { title: "Print Readiness", detail: "Accurate CMYK/bleed files ready for commercial printing." },
    ],
    process: [
      { step: "01", title: "Creative Brief", detail: "Confirm dimensions, print/digital specs, and messaging." },
      { step: "02", title: "Concept Direction", detail: "Develop layout options aligned to brand guidelines." },
      { step: "03", title: "Refinement", detail: "Polish typography, imagery, and hierarchy." },
      { step: "04", title: "Final Export", detail: "Deliver print-ready PDFs and web-optimized assets." },
    ],
    faqs: [
      {
        question: "Do you design graphics for both physical events and social media?",
        answer: "Yes, our designers create unified artwork across stage backdrops, print signage, and digital campaigns.",
      },
    ],
    relatedSlugs: ["corporate-branding", "presentation-brochure-design", "ui-ux-design"],
  },
  {
    division: "creative-digital",
    slug: "corporate-branding",
    title: "Corporate Branding",
    headline: "Cohesive Brand Identities Built for Long-Term Recognition",
    summary:
      "Logo systems, typography, color palettes, and brand guidelines that unify your digital platforms, corporate events, and retail spaces.",
    heroImage: MEDIA_MANIFEST.itDigital.corporateBranding,
    gallery: [
      MEDIA_MANIFEST.itDigital.graphicBranding,
      MEDIA_MANIFEST.itDigital.brochureDesign,
      MEDIA_MANIFEST.visualMerchandising.showroom,
    ],
    deliverables: [
      "Primary logo, responsive marks & monochrome variations",
      "Color system (HEX, RGB, CMYK) & typography hierarchy",
      "Brand guidelines manual & corporate stationery kit",
    ],
    components: [
      { title: "Identity System", detail: "Distinctive marks that scale from app icons to stage backdrops." },
      { title: "Brand Guidelines", detail: "Clear usage rules so internal teams and vendors stay consistent." },
      { title: "Touchpoint Rollout", detail: "Stationery, email signatures, signage, and digital templates." },
    ],
    process: [
      { step: "01", title: "Brand Discovery", detail: "Align on positioning, audience, and competitive landscape." },
      { step: "02", title: "Identity Exploration", detail: "Present logo concepts and typographic directions." },
      { step: "03", title: "System Buildout", detail: "Expand chosen direction into colors, patterns, and stationery." },
      { step: "04", title: "Guideline Handover", detail: "Deliver organized vector source files and brand manual." },
    ],
    faqs: [
      {
        question: "Do we receive editable vector source files?",
        answer: "Yes, we deliver organized vector files (SVG, PDF, AI/EPS) alongside web-ready PNG exports.",
      },
    ],
    relatedSlugs: ["graphic-design", "ui-ux-design", "presentation-brochure-design"],
  },
  {
    division: "creative-digital",
    slug: "presentation-brochure-design",
    title: "Presentation & Brochure Design",
    headline: "Executive Pitch Decks, Company Profiles & Print Brochures",
    summary:
      "Persuasive corporate presentations, capability decks, product catalogs, and print/digital brochures structured for clarity and authority.",
    heroImage: MEDIA_MANIFEST.itDigital.brochureDesign,
    gallery: [
      MEDIA_MANIFEST.itDigital.brochureDesign,
      MEDIA_MANIFEST.itDigital.graphicBranding,
      MEDIA_MANIFEST.businessIntro,
    ],
    deliverables: [
      "Corporate pitch decks & investor/client capability presentations",
      "Multi-page company profiles & product brochures (print & interactive PDF)",
      "Clean data visualizations, diagrams & executive typography",
    ],
    components: [
      { title: "Narrative Structure", detail: "Organize complex capabilities into clear, scannable slides." },
      { title: "Visual Hierarchy", detail: "Custom charts, diagrams, and clean grid layouts." },
      { title: "Editable & Print Formats", detail: "Delivered in editable presentation formats and press-ready PDFs." },
    ],
    process: [
      { step: "01", title: "Content Outline", detail: "Structure key messages, services, and proof points." },
      { step: "02", title: "Master Template", detail: "Design slide/page grids matching your corporate brand." },
      { step: "03", title: "Layout & Visuals", detail: "Typeset copy, diagrams, and photography." },
      { step: "04", title: "Final Delivery", detail: "Export screen-optimized and print-ready files." },
    ],
    faqs: [
      {
        question: "Can you redesign an existing company PPT or brochure?",
        answer: "Yes, we transform existing decks and Word/PDF drafts into polished, brand-consistent presentations and brochures.",
      },
    ],
    relatedSlugs: ["corporate-branding", "graphic-design", "b2b-lead-generation"],
  },
  {
    division: "creative-digital",
    slug: "video-production",
    title: "Video Production & Editing",
    headline: "Promotional Videos, Reels, Motion Graphics & Corporate Videos",
    summary:
      "Promotional videos, corporate videos, reels, video editing, motion graphics and creative video content crafted to elevate your brand narrative.",
    heroImage: MEDIA_MANIFEST.itDigital.videoProduction,
    gallery: [
      MEDIA_MANIFEST.itDigital.videoProduction,
      MEDIA_MANIFEST.itDigital.socialMedia,
      MEDIA_MANIFEST.itDigital.productPhotography,
    ],
    showcaseVideos: VIDEO_EDITING_DRIVE_VIDEOS,
    deliverables: [
      "Promotional brand & product showcase videos",
      "Short-form social media reels & vertical video edits",
      "Corporate capability films & motion graphics packages",
      "Color grading, motion titles & sound mixing",
    ],
    components: [
      { title: "Video Editing", detail: "Pacing, transitions, sound design, and color grading for crisp storytelling." },
      { title: "Promotional & Corporate Videos", detail: "Commercials, product explainers, and corporate capability films." },
      { title: "Reels & Motion Graphics", detail: "Scroll-stopping vertical reels and animated brand motion optimized for digital channels." },
    ],
    process: [
      { step: "01", title: "Script & Storyboard", detail: "Define key narrative beats, runtime, and format." },
      { step: "02", title: "Shoot or Footage Review", detail: "Capture commercial footage or assemble existing brand clips." },
      { step: "03", title: "Editing & Motion", detail: "Cut, color grade, and add branded motion titles/audio." },
      { step: "04", title: "Multi-Format Export", detail: "Deliver 16:9 widescreen and 9:16 social cuts." },
    ],
    faqs: [
      {
        question: "Do you handle both motion graphics and promotional social reels?",
        answer: "Yes, we produce full corporate capability videos, motion graphics, and short-form promotional reels.",
      },
    ],
    relatedSlugs: ["social-media-management", "product-photography", "digital-marketing"],
  },
  {
    division: "creative-digital",
    slug: "product-photography",
    title: "Product Photography",
    headline: "Studio Product Shoots, Catalogue & E-Commerce Visuals",
    summary:
      "Professional product shoots, catalogue photography and e-commerce visuals designed to elevate brand perception and online conversion.",
    heroImage: MEDIA_MANIFEST.itDigital.productPhotography,
    gallery: [
      MEDIA_MANIFEST.itDigital.productPhotography,
      MEDIA_MANIFEST.itDigital.ecommerce,
      MEDIA_MANIFEST.itDigital.graphicBranding,
    ],
    deliverables: [
      "High-resolution retouched product & tabletop photography",
      "Clean e-commerce white-background & styled lifestyle shots",
      "Print-ready catalogue photography with consistent color grading",
    ],
    components: [
      { title: "Studio Lighting", detail: "Controlled lighting highlighting texture, packaging, and finish." },
      { title: "E-Commerce Ready", detail: "Consistent angles and crops ready for online storefronts." },
      { title: "Catalogue Styling", detail: "Props and composition aligned to your brand guidelines." },
    ],
    process: [
      { step: "01", title: "Shot List & Styling", detail: "Plan SKU count, angles, and prop moodboard." },
      { step: "02", title: "Studio Capture", detail: "Shoot products with precision lighting and macro detail." },
      { step: "03", title: "Retouching", detail: "Clean blemishes, balance color, and crop for web/print." },
      { step: "04", title: "Asset Delivery", detail: "Provide high-res print files and web-optimized JPG/WebP." },
    ],
    faqs: [
      {
        question: "Can you pair product photography with e-commerce website development?",
        answer: "Yes, we shoot your product catalogue and integrate the visuals directly into your e-commerce storefront or brochure.",
      },
    ],
    relatedSlugs: ["e-commerce-development", "video-production", "graphic-design"],
  },
  {
    division: "creative-digital",
    slug: "hr-recruitment",
    title: "HR & Recruitment Services",
    headline: "Talent Acquisition, Candidate Sourcing & Hiring Support Only",
    summary:
      "Talent acquisition, candidate sourcing, resume screening, candidate shortlisting, interview coordination, recruitment support and hiring assistance only.",
    heroImage: MEDIA_MANIFEST.itDigital.hrRecruitment,
    gallery: [
      MEDIA_MANIFEST.itDigital.hrRecruitment,
      MEDIA_MANIFEST.businessIntro,
      MEDIA_MANIFEST.itDigital.enterprisePortal,
    ],
    deliverables: [
      "Talent acquisition & role-specific candidate sourcing",
      "Structured resume screening & candidate shortlisting",
      "Interview coordination, recruitment support & hiring assistance",
    ],
    components: [
      { title: "Talent Acquisition & Sourcing", detail: "Targeted candidate outreach across technical, creative, and corporate roles." },
      { title: "Resume Screening & Shortlisting", detail: "Structured preliminary screening and vetted candidate shortlists." },
      { title: "Interview Coordination & Hiring Assistance", detail: "Smooth interview scheduling, recruitment support, and offer coordination." },
    ],
    process: [
      { step: "01", title: "Role Intake", detail: "Clarify job description, required skills, experience, and budget." },
      { step: "02", title: "Sourcing & Screening", detail: "Source candidates and perform structured resume screening." },
      { step: "03", title: "Candidate Shortlisting", detail: "Present vetted, role-aligned candidate shortlists for review." },
      { step: "04", title: "Interview & Hiring Assistance", detail: "Coordinate interview rounds and support final hiring closure." },
    ],
    faqs: [
      {
        question: "Do you provide recruitment-only support without payroll or employee management?",
        answer: "Yes. This service is strictly recruitment-only: talent acquisition, candidate sourcing, resume screening, candidate shortlisting, interview coordination, recruitment support, and hiring assistance.",
      },
    ],
    relatedSlugs: ["web-development", "digital-marketing", "corporate-branding"],
  },

  // ========================
  // E. VISUAL MERCHANDISING (6)
  // ========================
  {
    division: "visual-merchandising",
    slug: "retail-displays",
    title: "Retail Displays",
    headline: "Strategic In-Store Retail Displays That Drive Engagement",
    summary:
      "Thoughtful product presentation, focal-point zoning, and custom fixture concepts designed to guide shopper flow and highlight hero merchandise.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.retailDisplay,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.retailDisplay,
      MEDIA_MANIFEST.visualMerchandising.showroom,
      MEDIA_MANIFEST.visualMerchandising.windowDisplay,
    ],
    deliverables: [
      "In-store focal point zoning & customer traffic flow plans",
      "Custom display fixture concepts, risers & product grouping layouts",
      "Seasonal refresh guidelines for retail store teams",
    ],
    components: [
      { title: "Focal Point Zoning", detail: "Position hero SKUs where shopper attention naturally lands." },
      { title: "Fixture & Lighting", detail: "Harmonize display materials with store illumination." },
      { title: "Modular Rollout", detail: "Adaptable guidelines across flagship and compact stores." },
    ],
    process: [
      { step: "01", title: "Store Walkthrough", detail: "Assess floor footprint, sightlines, and product mix." },
      { step: "02", title: "Zoning & Concept", detail: "Plan display zones, props, and material palettes." },
      { step: "03", title: "Fabrication Specs", detail: "Deliver technical drawings and visual placement guides." },
      { step: "04", title: "Installation Support", detail: "Supervise setup for crisp retail presentation." },
    ],
    faqs: [
      {
        question: "Can display concepts scale across multiple store sizes?",
        answer: "Yes, we design modular display systems that adapt cleanly across flagship showrooms and boutique footprints.",
      },
    ],
    relatedSlugs: ["window-displays", "showroom-branding", "point-of-sale-branding"],
  },
  {
    division: "visual-merchandising",
    slug: "window-displays",
    title: "Window Displays",
    headline: "Show-Stopping Storefront Windows That Convert Footfall",
    summary:
      "Seasonal, festive, and campaign-led window display installations engineered to turn passersby into store visitors.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.windowDisplay,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.windowDisplay,
      MEDIA_MANIFEST.visualMerchandising.retailDisplay,
      MEDIA_MANIFEST.visualMerchandising.showroom,
    ],
    deliverables: [
      "Seasonal & festive window display themes and 3D concepts",
      "Custom prop specifications, backdrop graphics & lighting direction",
      "Installation schedules & maintenance checklists",
    ],
    components: [
      { title: "Street-Level Impact", detail: "Bold silhouettes and lighting tuned for day and night visibility." },
      { title: "Seasonal Campaigns", detail: "Diwali, Pongal, wedding, and new-collection window refreshes." },
      { title: "Clean Fabrication", detail: "Durable materials built for crisp retail finish." },
    ],
    process: [
      { step: "01", title: "Campaign Brief", detail: "Align window story with collection launch or festival." },
      { step: "02", title: "3D Visualization", detail: "Preview backdrop, props, and lighting angles." },
      { step: "03", title: "Prop & Print Prep", detail: "Produce graphics and custom display elements." },
      { step: "04", title: "Night Installation", detail: "Install cleanly before store opening hours." },
    ],
    faqs: [
      {
        question: "Do you design festive window displays for retail chains?",
        answer: "Yes, we create scalable festive window concepts for Diwali, Pongal, Christmas, and seasonal sales.",
      },
    ],
    relatedSlugs: ["retail-displays", "signage", "point-of-sale-branding"],
  },
  {
    division: "visual-merchandising",
    slug: "exhibition-stalls",
    title: "Exhibition Stalls",
    headline: "High-Impact Trade Fair Booths & Expo Pavilions",
    summary:
      "Architectural booth design, large-format exhibition graphics, LED integration, and interactive product stations for trade expos and industry fairs.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.exhibitionBooth,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.exhibitionBooth,
      MEDIA_MANIFEST.visualMerchandising.retailDisplay,
      MEDIA_MANIFEST.visualMerchandising.showroom,
    ],
    deliverables: [
      "3D spatial booth concepts & photo-realistic stall visualizations",
      "Structural floorplans, elevations & electrical/AV specs",
      "Large-format wall graphics, product podiums & meeting zones",
    ],
    components: [
      { title: "Spatial Flow", detail: "Open, welcoming booth entries with dedicated demo and meeting areas." },
      { title: "AV & Demo Stations", detail: "Integrated screens and interactive product showcases." },
      { title: "Lead Capture Ready", detail: "QR registration counters linking visitors to your digital funnel." },
    ],
    process: [
      { step: "01", title: "Stall Spec Review", detail: "Review expo hall dimensions, open sides, and height rules." },
      { step: "02", title: "3D Stall Design", detail: "Present booth layout, branding, and lighting renders." },
      { step: "03", title: "Graphics & Fabrication", detail: "Prepare print files and coordinate stall build." },
      { step: "04", title: "Expo Handover", detail: "Verify AV, lighting, and hospitality readiness before day one." },
    ],
    faqs: [
      {
        question: "Can you combine exhibition stalls with digital lead capture?",
        answer: "Yes, we pair physical booth design with QR lead capture forms and post-expo digital follow-up campaigns.",
      },
    ],
    relatedSlugs: ["retail-displays", "showroom-branding", "signage"],
  },
  {
    division: "visual-merchandising",
    slug: "showroom-branding",
    title: "Showroom Branding",
    headline: "Cohesive Brand Environments for Corporate & Retail Showrooms",
    summary:
      "End-to-end showroom visual identity—combining wall graphics, product zones, wayfinding, and ambient presentation for lasting visitor trust.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.showroom,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.showroom,
      MEDIA_MANIFEST.visualMerchandising.retailDisplay,
      MEDIA_MANIFEST.visualMerchandising.exhibitionBooth,
    ],
    deliverables: [
      "Showroom wall branding, brand story murals & category headers",
      "Product demonstration bays & reception backdrop branding",
      "Consistent color, material & lighting alignment",
    ],
    components: [
      { title: "Reception & Brand Wall", detail: "Immediate brand authority at the showroom entrance." },
      { title: "Category Navigation", detail: "Clear visual zoning helping visitors explore product lines." },
      { title: "Unified Identity", detail: "Matches your website, brochures, and corporate signage." },
    ],
    process: [
      { step: "01", title: "Space Audit", detail: "Map showroom zones, walls, and visitor journey." },
      { step: "02", title: "Environmental Design", detail: "Design wall graphics, headers, and display bays." },
      { step: "03", title: "Material Production", detail: "Specify substrates, acrylics, and lighting finishes." },
      { step: "04", title: "On-Site Rollout", detail: "Coordinate clean installation across the showroom." },
    ],
    faqs: [
      {
        question: "Do you handle both B2B corporate experience centers and retail showrooms?",
        answer: "Yes, we design branded environments for industrial experience centers, textile/apparel showrooms, and retail stores.",
      },
    ],
    relatedSlugs: ["retail-displays", "signage", "corporate-branding"],
  },
  {
    division: "visual-merchandising",
    slug: "signage",
    title: "Signage",
    headline: "Architectural Wayfinding & Storefront Signage Systems",
    summary:
      "Clean, legible indoor and outdoor signage—from illuminated fascia boards and lobby directories to retail wayfinding systems.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.signage,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.windowDisplay,
      MEDIA_MANIFEST.visualMerchandising.showroom,
      MEDIA_MANIFEST.visualMerchandising.exhibitionBooth,
    ],
    deliverables: [
      "Storefront fascia, lobby logo signage & directional wayfinding",
      "Material, typography & illumination specifications",
      "Retail zone markers, aisle directories & illuminated branding panels",
    ],
    components: [
      { title: "Legibility & Contrast", detail: "Engineered for clear readability at viewing distance." },
      { title: "Material Finishes", detail: "Acrylic, brushed metal, LED backlit, and modular sign systems." },
      { title: "Brand Consistency", detail: "Exact color and logo proportions across every sign." },
    ],
    process: [
      { step: "01", title: "Wayfinding Audit", detail: "Identify entry points, corridors, and visibility angles." },
      { step: "02", title: "Signage Schedule", detail: "Design every sign type with dimensions and mount specs." },
      { step: "03", title: "Production Artwork", detail: "Deliver vector fabrication files for sign makers." },
      { step: "04", title: "Placement Check", detail: "Verify alignment, lighting, and finish on-site." },
    ],
    faqs: [
      {
        question: "Do you design signage for both corporate offices and retail storefronts?",
        answer: "Yes, we cover corporate lobby branding, retail fascia signage, and indoor directional wayfinding.",
      },
    ],
    relatedSlugs: ["showroom-branding", "point-of-sale-branding", "graphic-design"],
  },
  {
    division: "visual-merchandising",
    slug: "point-of-sale-branding",
    title: "Point-of-Sale Branding",
    headline: "High-Impact Counter Displays, Standees & Checkout Branding",
    summary:
      "Strategic point-of-sale (POS) materials—countertop displays, promotional danglers, shelf talkers, and checkout branding that lift last-mile visibility.",
    heroImage: MEDIA_MANIFEST.visualMerchandising.posBranding,
    gallery: [
      MEDIA_MANIFEST.visualMerchandising.retailDisplay,
      MEDIA_MANIFEST.itDigital.ecommerce,
      MEDIA_MANIFEST.visualMerchandising.showroom,
    ],
    deliverables: [
      "Countertop display units, shelf talkers & promotional standees",
      "Checkout zone branding, QR offer cards & packaging inserts",
      "Print-ready artwork & fabrication specifications",
    ],
    components: [
      { title: "Checkout Visibility", detail: "Capture attention at the final decision moment." },
      { title: "QR-Enabled POS", detail: "Bridge physical retail counters to digital catalogs and offers." },
      { title: "Campaign Agility", detail: "Easy-to-update inserts for seasonal promotions." },
    ],
    process: [
      { step: "01", title: "Counter Audit", detail: "Measure counter space and identify promotional priorities." },
      { step: "02", title: "POS Kit Design", detail: "Design cohesive standees, cards, and display headers." },
      { step: "03", title: "Print & Fabrication", detail: "Prepare die-lines and print-ready artwork." },
      { step: "04", title: "Store Deployment", detail: "Deliver kits ready for immediate counter placement." },
    ],
    faqs: [
      {
        question: "Can POS displays link shoppers to our online store or loyalty app?",
        answer: "Yes, we integrate scannable QR codes connecting physical counters to your e-commerce or mobile app.",
      },
    ],
    relatedSlugs: ["retail-displays", "signage", "e-commerce-development"],
  },
];

export function getServicesByDivision(divisionSlug) {
  return SERVICE_CATALOG.filter((s) => s.division === divisionSlug);
}

export function getServiceBySlug(divisionSlug, serviceSlug) {
  return SERVICE_CATALOG.find(
    (s) => s.division === divisionSlug && s.slug === serviceSlug
  );
}

export function getRelatedServices(relatedSlugs = []) {
  return relatedSlugs
    .map((slug) => SERVICE_CATALOG.find((s) => s.slug === slug))
    .filter(Boolean);
}
