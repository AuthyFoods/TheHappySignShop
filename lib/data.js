// Single source of truth for site content & image paths.
// To swap any image: drop your file into /public/images with the same name,
// or change the path here (e.g. "/images/hero.webp").

export const SITE = {
  name: "The Happy Signshop",
  tagline: "Custom Prints That Make You Stand Out",
  description:
    "Custom printed button badges, mouse pads and magnetic badges. High-quality, fully customizable, delivered Pan India.",
  email: "Happysignshop01@gmail.com",
  phone: "9342737313",
  whatsapp: "919342737313",
  address: "Sy no 7, Kengeri Hobli, 1st Main Rd, Sonnenahalli, Chikkabasthi, Bengaluru, Karnataka 560056",
  instagram: "https://www.instagram.com/thehappysignshop",
  instagramHandle: "@thehappysignshop",
};

// ---------------------------------------------------------------------------
// WhatsApp: every enquiry / order / quote action on the site opens a chat with
// a clear, pre-filled message so the team knows exactly what the customer wants.
// ---------------------------------------------------------------------------
const compose = (ask, points = []) =>
  [
    `Hello ${SITE.name}! 👋`,
    "",
    ask,
    ...(points.length ? ["", ...points.map((p) => `• ${p}`)] : []),
    "",
    "Please let me know the next steps. Thank you!",
  ].join("\n");

const ORDER_POINTS = ["Quantity needed:", "Size / variant:", "My design / logo: (I'll share it here)", "Delivery city & pincode:"];

export const WA = {
  general: compose("I'm interested in your custom printing services and would like some help."),
  quote: compose("I'd like to get a quote for custom printing.", ["What I need:", "Quantity:", "Delivery city:"]),
  custom: compose("I'd like to place a custom order with my own design.", ORDER_POINTS),
  bulk: compose("I'm looking for a bulk order quote at special pricing.", [
    "Product (badges / mouse pads / magnetic badges):",
    "Approx. quantity:",
    "Company / organisation:",
    "Delivery city & pincode:",
    "Required by (date):",
  ]),
  catalogue: compose("Could you please share your product catalogue and price list?"),
  contact: compose("I have a question and would like to talk to your team."),
  product: (title) => compose(`I want to order custom ${title}s.`, ORDER_POINTS),
  occasion: (title) =>
    compose(`I'm looking for custom merchandise for ${title}.`, ["Product I'm interested in:", "Approx. quantity:", "Required by (date):"]),
  featured: (title) => compose(`I saw "${title}" on your website and want something similar.`, ORDER_POINTS),
};

export const waLink = (msg = WA.general) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

// Open external links (WhatsApp, Instagram...) in a new tab, keep in-page anchors as they are.
export const linkProps = (href = "") =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export const NAV = [
  { label: "Home", href: "#home", icon: "Home" },
  {
    label: "Products",
    href: "#products",
    icon: "ShoppingBag",
    children: [
      { label: "Button Badge", href: waLink(WA.product("Button Badge")) },
      { label: "Mouse Pad", href: waLink(WA.product("Mouse Pad")) },
      { label: "Magnetic Badge", href: waLink(WA.product("Magnetic Badge")) },
    ],
  },
  { label: "Custom Order", href: waLink(WA.custom), icon: "Palette" },
  { label: "Bulk Order", href: waLink(WA.bulk), icon: "Boxes" },
  { label: "About Us", href: "#why", icon: "Info" },
  { label: "Contact", href: waLink(WA.contact), icon: "Headset" },
];

export const IMG = {
  hero: "/images/hero.png",
  customDesign: "/images/custom-design.png",
  bulk: "/images/bulk-boxes.png",
};

export const STATS = [
  { icon: "Briefcase", value: 1000, suffix: "+", label: "Custom Designs" },
  { icon: "Users", value: 500, suffix: "+", label: "Happy Customers" },
  { icon: "Truck", text: "Pan India", label: "Delivery" },
  { icon: "Award", value: 100, suffix: "%", label: "Quality Assured" },
];

export const PRODUCTS = [
  {
    title: "Button Badge",
    desc: "Custom badges for events, brands, teams and more.",
    img: "/images/product-button-badge.png",
    icon: "CircleDot",
    msg: WA.product("Button Badge"),
  },
  {
    title: "Mouse Pad",
    desc: "Personalized mouse pads with high-quality print & finish.",
    img: "/images/product-mouse-pad.png",
    icon: "Mouse",
    msg: WA.product("Mouse Pad"),
  },
  {
    title: "Magnetic Badge",
    desc: "Corporate custom & logo magnetic badges for branding, gifting & collections.",
    img: "/images/product-magnetic-badge.png",
    icon: "Magnet",
    msg: compose("I want to order corporate custom / logo Magnetic Badges.", ORDER_POINTS),
  },
];

export const WHY = [
  { icon: "Crown", title: "Premium Quality", desc: "Vibrant, durable & long-lasting prints." },
  { icon: "Zap", title: "Fully Customizable", desc: "Your design, your style." },
  { icon: "Boxes", title: "Bulk Orders", desc: "Special pricing for large quantities." },
  { icon: "Rocket", title: "Fast Delivery", desc: "On-time, anywhere in India." },
];

export const CUSTOM_POINTS = [
  "Corporate Orders",
  "Events & Campaigns",
  "College & Club Merchandise",
  "Branding & Promotions",
];

export const STEPS = [
  { icon: "CloudUpload", title: "Share Your Design", desc: "Upload your logo, artwork or idea." },
  { icon: "ImageIcon", title: "Get a Preview", desc: "We'll confirm the design and details with you." },
  { icon: "Printer", title: "We Print", desc: "High-quality production with premium finish." },
  { icon: "PackageCheck", title: "Delivered to You", desc: "Get it at your doorstep, anywhere in India." },
];

export const OCCASIONS = [
  { title: "Corporate Branding", img: "/images/occasion-corporate.png" },
  { title: "Schools & Colleges", img: "/images/occasion-schools.png" },
  { title: "Events & Exhibitions", img: "/images/occasion-events.png" },
  { title: "Gifting & Merchandise", img: "/images/occasion-gifting.png" },
  { title: "Clubs & Teams", img: "/images/occasion-clubs.png" },
];

export const FEATURED = [
  { title: "Good Vibes Badges", img: "/images/featured-1.png" },
  { title: "Galaxy Mouse Pad", img: "/images/featured-2.png" },
  { title: "Custom Name, Shape & Logo Magnets", img: "/images/featured-3.png" },
  { title: "Team Badges", img: "/images/featured-4.png" },
  { title: "Sunset Mouse Pad", img: "/images/featured-5.png" },
];

export const TESTIMONIALS = [
  {
    quote: "Excellent print quality and fast delivery! The badges came out exactly as we wanted.",
    name: "Rahul Sharma",
    role: "Event Organizer",
  },
  {
    quote: "Loved the mouse pads! The print quality is vibrant and the finish is premium. Highly recommended!",
    name: "Priya Mehta",
    role: "College Coordinator",
  },
  {
    quote: "Great experience for bulk order. Timely delivery and very professional support.",
    name: "Amit Verma",
    role: "Brand Manager",
  },
];

export const MARQUEE = [
  "Button Badges",
  "Mouse Pads",
  "Magnetic Badges",
  "Custom Prints",
  "Bulk Orders",
  "Pan India Delivery",
  "Premium Quality",
];
