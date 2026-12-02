import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DetailModal from "./DetailModal";
import RingsImg from "../assets/images/Rings.jpg";
import BabyShowerCoverImg from "../assets/images/baby-shower-cover.jpg";
import BabyShowerLeftImg from "../assets/images/baby-shower-left.jpg";
import BabyShowerRightImg from "../assets/images/baby-shower-right.jpg";
import PubertyCoverImg from "../assets/images/puberty-cover.jpg";
import PubertyLeftImg from "../assets/images/puberty-left.jpg";
import PubertyRightImg from "../assets/images/puberty-right.jpg";
import NamingCeremonyMainImg from "../assets/images/naming-ceremony-main.jpg";
import NamingCeremonySub1Img from "../assets/images/naming-ceremony-1.jpg";
import NamingCeremonySub2Img from "../assets/images/naming-ceremony-2.jpg";
import WeddingCoverImg from "../assets/images/wedding-cover.jpg";
import ReceptionCoverImg from "../assets/images/reception-cover.jpg";
import ReceptionLeftImg from "../assets/images/reception-left.jpg";
import ReceptionRightImg from "../assets/images/reception-right.jpg";
import HousewarmingMainImg from "../assets/images/housewarming-main.jpg";
import HousewarmingSub1Img from "../assets/images/housewarming-1.jpg";
import HousewarmingSub2Img from "../assets/images/housewarming-2.jpg";
import EngagementMainImg from "../assets/images/engagement-main.jpg";
import EngagementSub1Img from "../assets/images/engagement-1.jpg";
import EngagementSub2Img from "../assets/images/engagement-2.jpg";
import BirthdayMainImg from "../assets/images/birthday-main.jpg";
import BirthdaySub1Img from "../assets/images/birthday-1.jpg";
import BirthdaySub2Img from "../assets/images/birthday-2.jpg";
import DestinationWeddingMainImg from "../assets/images/destination-wedding-main.jpg";
import DestinationWeddingSub1Img from "../assets/images/destination-wedding-1.jpg";
import DestinationWeddingSub2Img from "../assets/images/destination-wedding-2.jpg";
import OfficeCelebrationMainImg from "../assets/images/office-celebration-main.jpg";
import OfficeCelebrationSub1Img from "../assets/images/office-celebration-1.jpg";
import CateringRightImg from "../assets/images/catering-right.jpg";
import AnniversaryRightImg from "../assets/images/anniversary-right.jpg";
import LaunchLeftImg from "../assets/images/launch-left.jpg";
import AwardsLeftImg from "../assets/images/awards-left.jpg";
import AwardsCentreImg from "../assets/images/awards-centre.jpg";
import TeamOutingCentreImg from "../assets/images/team-outing-centre.jpg";
import TeamOutingRightImg from "../assets/images/team-outing-right.jpg";
import CelebrationRightImg from "../assets/images/celebration-right.jpg";
import LaunchLeftImg from "../assets/images/launch-left.jpg";
import AwardsLeftImg from "../assets/images/awards-left.jpg";
import AwardsCentreImg from "../assets/images/awards-centre.jpg";
import TeamOutingCentreImg from "../assets/images/team-outing-centre.jpg";
import TeamOutingRightImg from "../assets/images/team-outing-right.jpg";
import CelebrationRightImg from "../assets/images/celebration-right.jpg";

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_ITEMS = [
  {
    id: "wedding",
    title: "WEDDING",
    subtitle: "MANDAP ARCHITECTURE & TRADITIONAL CEREMONIES",
    category: "Wedding",
    date: "2026",
    bgGradient: "from-[#261b16] via-[#1a120e] to-[#100b08]",
    accentBorder: "border-[#C8A25D]/35",
    mainImage: WeddingCoverImg,
    subImage1: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    subImage2: RingsImg,
    summary: "Bespoke traditional and contemporary wedding planning with grand floral mandaps, ceremonial acoustics, guest hospitality, and authentic wedding feasts.",
    deliverables: [
      "Custom Floral Mandap & Muhurtham Stage",
      "Bridal Entry & Ceremonial Lighting",
      "Guest Hospitality & Seating Coordination",
      "Traditional Banana-Leaf Wedding Sadhya"
    ]
  },
  {
    id: "reception",
    title: "RECEPTION",
    subtitle: "GRAND GALA STAGES & EVENING HOSPITALITY",
    category: "Reception",
    date: "2026",
    bgGradient: "from-[#221926] via-[#17111a] to-[#0e0a10]",
    accentBorder: "border-[#e879f9]/25",
    mainImage: ReceptionCoverImg,
    subImage1: ReceptionLeftImg,
    subImage2: ReceptionRightImg,
    summary: "Glamorous wedding reception evenings featuring red-carpet welcome tunnels, illuminated couple stages, live music, and multi-cuisine banquet dining.",
    deliverables: [
      "Grand Couple Stage & Floral Chandeliers",
      "Live Band, DJ & LED Backdrop Production",
      "VIP Lounge & Photo Booth Experiences",
      "Multi-Cuisine Gala Buffet & Live Counters"
    ]
  },
  {
    id: "destination-wedding",
    title: "DESTINATION WEDDING",
    subtitle: "PLANNER, MANDAP & ROYAL HOSPITALITY",
    category: "Destination Wedding",
    date: "2026",
    bgGradient: "from-[#251f14] via-[#19150d] to-[#100d08]",
    accentBorder: "border-[#C8A25D]/30",
    mainImage: DestinationWeddingMainImg,
    subImage1: DestinationWeddingSub1Img,
    subImage2: DestinationWeddingSub2Img,
    summary: "Complete destination wedding planning—from venue scouting, mandap architecture, and Sangeet nights to guest travel and multi-day traditional feasts.",
    deliverables: [
      "Resort & Heritage Venue Management",
      "Custom Mandap, Haldi & Sangeet Decor",
      "Guest Concierge, Travel & Stay Logistics",
      "Traditional Sadhya & Royal Banquet Dining"
    ]
  },
  {
    id: "engagement",
    title: "ENGAGEMENT",
    subtitle: "RING CEREMONIES & FLORAL STAGES",
    category: "Engagement",
    date: "2026",
    bgGradient: "from-[#261a1d] via-[#1a1113] to-[#100a0b]",
    accentBorder: "border-[#f43f5e]/25",
    mainImage: EngagementMainImg,
    subImage1: EngagementSub1Img,
    subImage2: EngagementSub2Img,
    summary: "Intimate and grand engagement ceremonies featuring custom floral backdrops, ring-exchange staging, ambient lighting, and guest hospitality.",
    deliverables: [
      "Floral Stage & Ring-Exchange Backdrop",
      "Warm Ambient Lighting & Walkway Decor",
      "Welcome Refreshments & Buffet Catering",
      "Guest Seating & Photography Coordination"
    ]
  },
  {
    id: "baby-shower",
    title: "BABY SHOWER",
    subtitle: "SEEMANTHAM & FLORAL CELEBRATIONS",
    category: "Baby Shower",
    date: "2026",
    bgGradient: "from-[#182226] via-[#10171a] to-[#0a0e10]",
    accentBorder: "border-[#38bdf8]/25",
    mainImage: BabyShowerCoverImg,
    subImage1: BabyShowerLeftImg,
    subImage2: BabyShowerRightImg,
    summary: "Warm Seemantham and baby shower celebrations styled with pastel floral arches, themed photo corners, interactive family games, and curated treats.",
    deliverables: [
      "Pastel Floral & Swing Stage Backdrop",
      "Custom Welcome Signage & Photo Booth",
      "Interactive Family Games & Hosting",
      "Traditional Sweets, Snacks & Lunch Service"
    ]
  },
  {
    id: "naming-ceremony",
    title: "NAMING CEREMONY",
    subtitle: "NAMAKARANAM CRADLE & STAGE STYLING",
    category: "Naming Ceremony",
    date: "2026",
    bgGradient: "from-[#211a29] via-[#16111c] to-[#0e0a12]",
    accentBorder: "border-[#a78bfa]/25",
    mainImage: NamingCeremonyMainImg,
    subImage1: NamingCeremonySub1Img,
    subImage2: NamingCeremonySub2Img,
    summary: "Memorable baby naming ceremonies centered around floral-draped cradles, soft pastel stage lighting, personalized name reveals, and warm family dining.",
    deliverables: [
      "Floral Cradle & Moon-Arch Stage Setup",
      "Personalized Baby Name Reveal Backdrop",
      "Gentle Ambient Lighting & Sound",
      "Curated Family Buffet & Return Gift Desk"
    ]
  },
  {
    id: "puberty-function",
    title: "PUBERTY FUNCTION",
    subtitle: "TRADITIONAL CEREMONIES & STAGE DECOR",
    category: "Puberty Function",
    date: "2026",
    bgGradient: "from-[#261822] via-[#1a1017] to-[#100a0e]",
    accentBorder: "border-[#ec4899]/25",
    mainImage: PubertyCoverImg,
    subImage1: PubertyLeftImg,
    subImage2: PubertyRightImg,
    summary: "Graceful traditional puberty ceremony planning with heritage floral mandaps, ceremonial seating, Nadaswaram acoustics, and authentic banana-leaf dining.",
    deliverables: [
      "Traditional Lotus & Garland Stage Decor",
      "Ceremonial Seating & Pooja Arrangements",
      "Live Traditional Music & Welcome Arch",
      "Authentic Banana-Leaf Virundhu Catering"
    ]
  },
  {
    id: "birthday-celebrations",
    title: "BIRTHDAY CELEBRATIONS",
    subtitle: "THEMED BACKDROPS, BALLOONS & FUN",
    category: "Birthday Celebrations",
    date: "2026",
    bgGradient: "from-[#161e29] via-[#0f141c] to-[#090c11]",
    accentBorder: "border-[#60a5fa]/25",
    mainImage: BirthdayMainImg,
    subImage1: BirthdaySub1Img,
    subImage2: BirthdaySub2Img,
    summary: "Vibrant milestone and kids' birthday parties featuring bespoke 3D backdrops, organic balloon garlands, marquee lights, magicians, and live food stations.",
    deliverables: [
      "Custom Theme Arch & Marquee Number Lights",
      "Organic Balloon Installations & Cake Table",
      "MC, Games, Magic Show & Mascot Acts",
      "Kids-Friendly & Family Buffet Counters"
    ]
  },
  {
    id: "anniversary-celebration",
    title: "ANNIVERSARY CELEBRATION",
    subtitle: "MILESTONE DINNERS & ROMANTIC SETUPS",
    category: "Anniversary Celebration",
    date: "2026",
    bgGradient: "from-[#262015] via-[#1a160e] to-[#100d08]",
    accentBorder: "border-[#facc15]/25",
    mainImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    subImage1: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
    subImage2: AnniversaryRightImg,
    summary: "Elegant silver, golden, and milestone anniversary celebrations featuring neon script signage, marquee numbers, live acoustic music, and candlelit gala dining.",
    deliverables: [
      "Neon Script & Marquee Milestone Backdrop",
      "Gold & White Balloon Ring Installations",
      "Live Acoustic Music & Toast Hosting",
      "Multi-Course Candlelit Gala Catering"
    ]
  },
  {
    id: "house-warming",
    title: "HOUSE WARMING FUNCTIONS",
    subtitle: "GRIHA PRAVESHAM DECOR & FEASTS",
    category: "House Warming Functions",
    date: "2026",
    bgGradient: "from-[#1a241b] via-[#111812] to-[#0a0f0b]",
    accentBorder: "border-[#4ade80]/25",
    mainImage: HousewarmingMainImg,
    subImage1: HousewarmingSub1Img,
    subImage2: HousewarmingSub2Img,
    summary: "Auspicious Griha Pravesham arrangements with fresh mango-leaf torans, marigold facade garlands, shamiana seating, and traditional breakfast & lunch service.",
    deliverables: [
      "Fresh Flower & Mango-Leaf Entrance Decor",
      "Outdoor Shamiana, Seating & Cooling Fans",
      "Traditional Morning Tiffin & Coffee Counters",
      "Festive Banana-Leaf Lunch Hospitality"
    ]
  },
  {
    id: "conferences",
    title: "CONFERENCES",
    subtitle: "SEMINARS, SUMMITS & DEALER MEETS",
    category: "Conferences & Seminars",
    date: "2026",
    bgGradient: "from-[#241914] via-[#1a120e] to-[#120d0a]",
    accentBorder: "border-[#b56c4d]/30",
    mainImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    subImage1: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=600&q=80",
    subImage2: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
    summary: "Seamless execution of corporate conferences, industry summits, and dealer meets with full AV setup, stage production, and delegate hospitality.",
    deliverables: [
      "Venue & Auditorium Stage Production",
      "HD LED Walls & Sound Systems",
      "Delegate Check-In & Hospitality Desk",
      "Conference Catering & High-Tea Breaks"
    ]
  },
  {
    id: "product-launches",
    title: "LAUNCHES",
    subtitle: "PRODUCT LAUNCHES & BRAND REVEALS",
    category: "Product Launches",
    date: "2026",
    bgGradient: "from-[#141e26] via-[#0e161c] to-[#090f13]",
    accentBorder: "border-[#38bdf8]/20",
    mainImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    subImage1: LaunchLeftImg,
    subImage2: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80",
    summary: "Grand unveiling events for new products or brand announcements—combining synchronized lighting, stage reveals, and VIP press hosting.",
    deliverables: [
      "Dramatic Product Reveal Choreography",
      "Synchronized Lighting & Sound Cues",
      "Press, Media & VIP Lounge Hosting",
      "Celebratory Cocktail & Gala Dining"
    ]
  },
  {
    id: "award-nights",
    title: "AWARD NIGHTS",
    subtitle: "ANNUAL DAY & RECOGNITION GALAS",
    category: "Annual Day & Award Nights",
    date: "2026",
    bgGradient: "from-[#221c2b] via-[#17131e] to-[#0f0c14]",
    accentBorder: "border-[#c084fc]/20",
    mainImage: AwardsCentreImg,
    subImage1: AwardsLeftImg,
    subImage2: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
    summary: "Glamorous company milestone celebrations and employee recognition ceremonies with red-carpet themes, engraved trophies, and live entertainment.",
    deliverables: [
      "Red Carpet & Theme Stage Decor",
      "Custom Engraved Trophies & Mementos",
      "Professional MCs, Bands & Cultural Acts",
      "Multi-Course Gala Banquet Service"
    ]
  },
  {
    id: "team-building",
    title: "TEAM OUTINGS",
    subtitle: "TEAM BUILDING & CORPORATE RETREATS",
    category: "Team Building & Outings",
    date: "2026",
    bgGradient: "from-[#182420] via-[#101815] to-[#0a100e]",
    accentBorder: "border-[#34d399]/20",
    mainImage: TeamOutingCentreImg,
    subImage1: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80",
    subImage2: TeamOutingRightImg,
    summary: "Energizing one-day picnics, curated resort stays, and engaging team-building activities that boost morale and workplace collaboration.",
    deliverables: [
      "Resort Bookings & Travel Logistics",
      "Facilitator-Led Team Challenges",
      "Outdoor & Indoor Group Games",
      "All-Day Breakfast, Lunch & Refreshments"
    ]
  },
  {
    id: "festive-events",
    title: "CELEBRATIONS",
    subtitle: "OFFICE FESTIVE & CULTURAL EVENTS",
    category: "Office Festive Celebrations",
    date: "2026",
    bgGradient: "from-[#261820] via-[#1a1015] to-[#100a0d]",
    accentBorder: "border-[#f472b6]/20",
    mainImage: OfficeCelebrationMainImg,
    mainObjectClass: "object-contain bg-[#100a0d]",
    subImage1: OfficeCelebrationSub1Img,
    subImage2: CelebrationRightImg,
    summary: "Vibrant in-office thematic decorations, cultural programs, and interactive activities tailored for Diwali, Pongal, Christmas, and Women's Day.",
    deliverables: [
      "Workplace & Lobby Festive Decor",
      "Cultural Programs & Employee Contests",
      "Traditional Sweets & Festive Treats",
      "Banana-Leaf Virundhu Team Lunches"
    ]
  },
  {
    id: "catering",
    title: "CATERING",
    subtitle: "A-TO-Z HOSPITALITY & LIVE COUNTERS",
    category: "Catering & Hospitality",
    date: "2026",
    bgGradient: "from-[#241f19] via-[#191511] to-[#100d0a]",
    accentBorder: "border-[#C8A25D]/30",
    mainImage: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    subImage1: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80",
    subImage2: CateringRightImg,
    summary: "Multi-cuisine corporate catering, live food counters, welcome refreshments, and uniformed hospitality service under strict hygiene standards.",
    deliverables: [
      "South, North Indian, Continental & Chinese Menus",
      "Live Chaat, Dosa, Grill & Dessert Counters",
      "Welcome Drinks & Executive Coffee Breaks",
      "Gala Dinners & Uniformed Service Staff"
    ]
  },
];

export default function FlolapoShowcaseGallery() {
  const containerRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timeoutId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".editorial-showcase-canvas");

      cards.forEach((card, i) => {
        const cardImg = card.querySelector("img");
        if (cardImg) {
          gsap.fromTo(
            cardImg,
            { scale: 1.0 },
            {
              scale: isMobile ? 1.06 : 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "center 35%",
                scrub: 0.7,
              },
            }
          );
        }

        if (i < cards.length - 1) {
          const nextCard = cards[i + 1];
          const innerContent = card.querySelector(".editorial-canvas-inner");

          if (innerContent && nextCard) {
            gsap.to(innerContent, {
              scrollTrigger: {
                trigger: nextCard,
                start: "top 80%",
                end: "top 20%",
                scrub: 0.5,
              },
              scale: 0.92,
              filter: "blur(4px)",
              opacity: 0.45,
              y: -25,
              ease: "none",
            });
          }
        }
      });
    }, containerRef);

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }, 200);
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        id="selected-works"
        className="relative py-20 sm:py-28 bg-[#0a0a0a] text-[#ECE5D8] border-t border-white/10 select-none"
        aria-label="Selected Works Showcase"
      >
        <div className="site-container">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20 pb-6 border-b border-white/10">
            <div>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C8A25D] font-semibold block mb-2 font-sans">
                Portfolio Showcase
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#ECE5D8]">
                Selected Works
              </h2>
            </div>
            <Link
              to="/work"
              className="px-6 py-2.5 rounded-full border border-white/20 text-xs uppercase tracking-widest text-[#ECE5D8] hover:text-black hover:bg-[#C8A25D] hover:border-[#C8A25D] font-medium self-start sm:self-auto transition-all duration-200 inline-flex items-center gap-2 group cursor-pointer"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A25D] group-hover:text-black transition-colors" />
            </Link>
          </div>

          {/* Editorial Canvas Stacking Stack */}
          <div className="relative space-y-16 sm:space-y-24">
            {SHOWCASE_ITEMS.map((item, index) => (
              <div
                key={item.id}
                className="editorial-showcase-canvas sticky top-20 sm:top-24 pb-6 sm:pb-8"
                style={{ zIndex: 10 + index }}
              >
                {/* Inner Transform Wrapper (Stacking Scroll Depth Animation) */}
                <div className="editorial-canvas-inner will-change-transform origin-top">
                  <div
                    onClick={() => setSelectedItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedItem(item);
                      }
                    }}
                    className={`block relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 ${item.accentBorder} shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-gradient-to-b ${item.bgGradient} p-5 sm:p-8 lg:p-10 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C8A25D] flex flex-col justify-between`}
                  >
                    {/* Subtle Organic Shadow Background Texture */}
                    <div className="absolute inset-0 bg-black/30 pointer-events-none" />

                    {/* Top Metadata & Action Bar (Aligned Baseline) */}
                    <div className="relative z-20 flex items-center justify-between w-full pb-4 sm:pb-6 border-b border-white/10">
                      <div className="flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C8A25D] font-mono">
                        <span className="font-bold">0{index + 1}</span>
                        <span className="text-white/30">·</span>
                        <span>{item.date}</span>
                        <span className="text-white/30">·</span>
                        <span className="text-[#ECE5D8] hidden xs:inline">{item.category}</span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-[#C8A25D] group-hover:text-white font-semibold transition-colors">
                        <span>EXPLORE DISCIPLINE</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A25D] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>

                    {/* Center Layered Photographic Collage & Title Composition */}
                    <div className="relative z-10 my-auto w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-6 sm:py-8">
                      
                      {/* Photographic Collage Arrangement */}
                      <div className="relative w-full flex items-center justify-center my-2">
                        
                        {/* Left Supporting Photo */}
                        {item.subImage1 && (
                          <div className="absolute left-2 sm:left-6 md:left-12 lg:left-16 top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-40 aspect-[3/4] bg-black border-2 sm:border-[3px] border-black rounded-xs overflow-hidden shadow-xl transform -rotate-3 group-hover:-rotate-1 group-hover:scale-105 transition-all duration-500 z-10">
                            <img
                              src={item.subImage1}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Main Center Dominant Photo (Visual Anchor) */}
                        <div className="relative z-20 w-52 sm:w-72 md:w-88 lg:w-[420px] aspect-[16/10] bg-black border-[3px] sm:border-4 border-black rounded-xs overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] group-hover:scale-[1.02] transition-transform duration-500">
                          <img
                            src={item.mainImage}
                            alt={item.title}
                            className={`w-full h-full ${item.mainObjectClass || "object-cover"} filter contrast-105`}
                          />
                        </div>

                        {/* Right Supporting Photo */}
                        {item.subImage2 && (
                          <div className="absolute right-2 sm:right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-40 aspect-[3/4] bg-black border-2 sm:border-[3px] border-black rounded-xs overflow-hidden shadow-xl transform rotate-3 group-hover:rotate-1 group-hover:scale-105 transition-all duration-500 z-10">
                            <img
                              src={item.subImage2}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                      </div>

                      {/* Condensed Editorial Typography Title (Properly Sized, 100% Guaranteed No Overflow) */}
                      <div className="relative z-30 mt-4 sm:mt-6 text-center pointer-events-none w-full max-w-full px-4 overflow-visible">
                        <h3
                          className="font-bold uppercase text-[#F3EDE2] drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] leading-none select-none tracking-[0.06em] sm:tracking-[0.1em]"
                          style={{
                            fontFamily: "'Bebas Neue', 'Oswald', 'Six Caps', sans-serif",
                            fontSize: "clamp(2.2rem, 5.5vw, 4.8rem)",
                          }}
                        >
                          {item.title}
                        </h3>

                        {/* Subtitle Line */}
                        <p className="font-heading text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#DFB873] font-semibold mt-1.5 sm:mt-2.5 drop-shadow-md">
                          {item.subtitle}
                        </p>
                      </div>

                    </div>

                    {/* Bottom Metadata & Action Bar */}
                    <div className="relative z-20 flex items-center justify-between w-full pt-4 sm:pt-5 border-t border-white/10 text-[11px] sm:text-xs text-white/70">
                      <span className="uppercase tracking-widest font-mono text-white/50">
                        Sun Shine Studio · Multidiscipline
                      </span>

                      <div className="inline-flex items-center gap-1 text-[11px] sm:text-xs uppercase tracking-widest text-[#DFB873] font-semibold group-hover:text-white transition-colors">
                        <span>VIEW DETAILS</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Smooth Detail Popup Modal */}
      <DetailModal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        item={selectedItem}
        type="service"
      />
    </>
  );
}
