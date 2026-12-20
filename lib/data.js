// Single source of truth for site content & image paths.
// To swap any image: drop your file into /public/images with the same name,
// or change the path here (e.g. "/images/hero.webp").

export const SITE = {
  name: "The Happy Signshop",
  tagline: "Custom Prints That Make You Stand Out",
  // Canonical site address (www). Used for SEO: canonical URL, sitemap, Open Graph, structured data.
  url: "https://www.thehappysignshop.in",
  description:
    "Custom printed button badges, mouse pads & magnetic badges in Bengaluru. Premium quality, fully customizable, bulk orders and Pan India delivery. Get a quote on WhatsApp.",
  seoTitle: "Custom Button Badges, Mouse Pads & Magnetic Badges in Bengaluru | The Happy Signshop",
  email: "Happysignshop01@gmail.com",
  phone: "9342737313",
  whatsapp: "919342737313",
  address: "Sy no 7, Kengeri Hobli, 1st Main Rd, Sonnenahalli, Chikkabasthi, Bengaluru, Karnataka 560056",
  addressParts: {
    street: "Sy no 7, Kengeri Hobli, 1st Main Rd, Sonnenahalli, Chikkabasthi",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560056",
    country: "IN",
  },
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

// Real customer reviews from our Google Business profile (text as written by the customers;
// only obvious spelling typos were fixed). Photos are the ones those customers uploaded.
export const GOOGLE_REVIEWS = {
  rating: "4.9",
  count: 82,
  url: "https://share.google/PduEzvQ9RbXBS5DZt",
};

export const TESTIMONIALS = [
  {
    quote:
      "Got these badges done for my company, Zumborae Customs! The Happy Signshop has done a neat job and delivered on time as told. Highly recommend!",
    name: "Jayesh S M",
    role: "Google Local Guide · Badges",
    img: "/images/reviews/review-jayesh-full.jpg",
    imgAlt: "Custom badges delivered to Zumborae Customs",
    imgFit: "cover",
    imgPos: "50% 84%",
  },
  {
    quote:
      "Very efficient and quick service, quality of work is great. Designed and tailored name plate as per our requirement and delivered within a day, thank you.",
    name: "Niket Patil",
    role: "Google Review · Name Plate",
  },
  {
    quote:
      "Ordered name plate for my new home. They designed exactly as per the selection and quality was awesome. They sent to my native from Bangalore. I am happy with the service. Keep up the good work.",
    name: "pramod kumar",
    role: "Google Local Guide · Name Plate",
    img: "/images/reviews/review-pramod-full.jpg",
    imgAlt: "Custom name plate made for a customer's new home",
  },
  {
    quote:
      "One stop shop for all type of sign boards, and for any kind of printing solutions. I strongly recommend Mr Arsalan Khan to consult for your needs. He is a fantastic designer, creative and soft speaking person.",
    name: "Tiger Hafeez",
    role: "Google Review · Sign Boards",
  },
  {
    quote:
      "Excellent work.",
    name: "Suresh Sabayya",
    role: "Google Review · Signboard",
    img: "/images/reviews/review-suresh-sabayya.jpg",
    imgAlt: "Illuminated cafe signboard shared by the customer",
  },
  {
    quote:
      "The Happy sign shop really keep their customers HAPPY with their prompt work. Even without visiting their shop I could get my work done on time with reasonable price.",
    name: "Shridhar Hegde",
    role: "Google Local Guide",
  },
  {
    quote:
      "Main ne bahut saare LED boards dekhe hain market mein aur online, lekin jab isne apna custom LED Board banaya, toh sach mein dil jeet liya! Yeh board sirf ek display nahi, balki ek masterpiece hai jo tune apne haathon se banaya hai.",
    name: "Mr irfan Khan",
    role: "Google Review · LED Board",
    img: "/images/reviews/review-irfan-full.jpg",
    imgAlt: "Custom signboard made for a salon",
    imgFit: "cover",
    imgPos: "50% 50%",
  },
  {
    quote:
      "Very nice and creative work! The name board looks fantastic, and the service was excellent. Highly recommended for their creativity, quality, and professional service.",
    name: "Shaila N",
    role: "Google Review · Name Board",
  },
  {
    quote:
      "Good work, above the expectation, work was done on time.",
    name: "Uday Kumar",
    role: "Google Local Guide · Signboard",
    img: "/images/reviews/review-uday.jpg",
    imgAlt: "Cafe signboard with 3D letters shared by the customer",
  },
  {
    quote:
      "A highly supportive team that consistently delivers creative designs and tailored solutions. Their pricing is competitive, making them an excellent choice. Highly recommended.",
    name: "Ganga Patil",
    role: "Google Local Guide",
  },
  {
    quote:
      "Good quality material as well as excellent service.",
    name: "Gangadhar C",
    role: "Google Review · Signage",
    img: "/images/reviews/review-gangadhar-full.jpg",
    imgAlt: "Tea-pot signage made for a customer",
  },
  {
    quote:
      "Nice work, print quality 10 on 10.",
    name: "Tasmiya Khanum",
    role: "Google Review · Printing",
  },
  {
    quote:
      "Well done work! Professional in the field. Very humble and does the work on-time. All the Best!",
    name: "Dr. Yogaraje Gowda C V",
    role: "Google Review",
  },
  {
    quote:
      "Good service. The lighting board is superb, it's looking very nice and very attractive. All stickering also very nice. Totally I am fully satisfied.",
    name: "Suresh",
    role: "Google Review · Lighting Board",
  },
  {
    quote:
      "Fantastic, wonderful finishing and very helpful in terms of time.",
    name: "Shashank R",
    role: "Google Review",
  },
  {
    quote:
      "Good professional. We are very happy with his job, excited as we assigned to him.",
    name: "radha krishnan",
    role: "Google Review",
  },
  {
    quote:
      "Good work and reasonable price.",
    name: "bimsingh pawarpawar",
    role: "Google Review",
  },
  {
    quote:
      "Nice product, on time delivery.",
    name: "sumitha bhanumathy",
    role: "Google Review",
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
