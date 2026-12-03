/**
 * Centralized Corporate Information Architecture & Navigation
 * Mirrors the reference HTML navigation with dropdowns for all divisions.
 */

export const PRIMARY_NAV = [
  { name: "Home", path: "/home" },
  { name: "About Us", path: "/about" },
  {
    name: "Corporate Events",
    path: "/corporate-events",
    children: [
      { name: "Conferences & Seminars", path: "/corporate-events/conferences-seminars" },
      { name: "Product Launches & Brand Reveals", path: "/corporate-events/product-launches" },
      { name: "Annual Day & Award Nights", path: "/corporate-events/annual-day-award-nights" },
      { name: "Catering & Hospitality", path: "/corporate-events/catering-hospitality-services" },
      { name: "Event Photography & Videography", path: "/corporate-events/event-photography-videography" },
      { name: "A-Z Events", path: "/corporate-events/a-z-events" },
      { name: "Catering & Hospitality Overview", path: "/catering-hospitality" },
    ],
  },
  {
    name: "Catering & Hospitality",
    path: "/catering-hospitality",
    children: [
      { name: "Corporate Catering", path: "/catering-hospitality/corporate-catering" },
      { name: "Multi-Cuisine Catering", path: "/catering-hospitality/multi-cuisine-catering" },
      { name: "Buffet & Dining", path: "/catering-hospitality/buffet-and-dining" },
      { name: "Live Food Counters", path: "/catering-hospitality/live-food-counters" },
      { name: "Tea, Coffee & Refreshments", path: "/catering-hospitality/tea-coffee-refreshments" },
      { name: "Corporate Gala Dining", path: "/catering-hospitality/corporate-gala-dining" },
      { name: "Festive & Traditional Catering", path: "/catering-hospitality/festive-traditional-catering" },
    ],
  },
  {
    name: "IT & Creative",
    path: "/it-services",
    children: [
      { name: "Web Development", path: "/it-services/web-development" },
      { name: "Mobile App Development", path: "/it-services/mobile-app-development" },
      { name: "E-Commerce & Enterprise Portals", path: "/it-services/e-commerce-development" },
      { name: "Digital Marketing & SEO", path: "/creative-digital/digital-marketing" },
      { name: "UI/UX, Graphic Design & Branding", path: "/creative-digital/ui-ux-design" },
      { name: "Visual Merchandising & Stalls", path: "/visual-merchandising" },
    ],
  },
  { name: "Our Work", path: "/work" },
  { name: "Contact", path: "/contact" },
];

export const FOOTER_COLUMNS = {
  divisions: [
    { name: "Corporate Events", path: "/corporate-events" },
    { name: "Catering & Hospitality", path: "/catering-hospitality" },
    { name: "IT Services", path: "/it-services" },
    { name: "Digital & Creative", path: "/creative-digital" },
    { name: "Visual Merchandising", path: "/visual-merchandising" },
  ],
  company: [
    { name: "Home", path: "/home" },
    { name: "About Us", path: "/about" },
    { name: "All Services", path: "/our-services" },
    { name: "Our Work", path: "/work" },
    { name: "Contact / Get a Quote", path: "/contact" },
  ],
};
