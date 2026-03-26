export const client = {
  // Business Details
  name: "Penn Garden Maintenance Ltd",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in High Wycombe.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07496 882773",
  email: "",
  website: "",

  // Location
  address: "High Wycombe",
  city: "High Wycombe",
  county: "",
  postcode: "",
  basedIn: "High Wycombe",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "9",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Norma McNicol", rating: 5, text: "Chris and the team transformed my tiny garden into a beautiful space.  The team were hard working and professional. Also Chris helped me find the materials and features I wanted. Thank you!", date: "a month ago" },
    { name: "Harjeet Drubra", rating: 5, text: "Ryan and his team are the best garden maintenance that I have used in the area. I have large gardens both front and back which Ryan has maintained for several years. He not only keeps the gardens looking great but is also excellent at proactively suggesting work to be done. I highly recommend Ryan and Penn Garden Maintenance.", date: "7 months ago", badge: "Local Guide" },
    { name: "Mike Dugdale", rating: 5, text: "Excellent service, very helpful friendly staff and a great job", date: "a year ago" },
    { name: "John Penberthy-Smith", rating: 5, text: "Great personal service, knowledgeable and good advice. Hard working and responsive", date: "a year ago" },
    { name: "Sonya Fesiak", rating: 5, text: "Since moving to the Uk 3 years ago, I have trusted PGM to maintain my garden to make it a fabulous place to relax in and entertain. Since then, I have moved to a new home with a much larger garden and everyone on the team was able to easily adapt to the much larger space. The team is always on time and quotes time frames accurately for extra jobs required. Very friendly and approachable staff, happy to see them on the property every week :).", date: "3 years ago", badge: "Local Guide" },
    { name: "Hamdan Ulhaq", rating: 1, text: "Not Happy at all he was fine in the beginning and then he over charged me . As double what I was paying my last gardener. He was so rude I won’t recommend him .", date: "3 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Penn Garden Maintenance Ltd | Landscaper in High Wycombe",
    description: "Professional landscaper in High Wycombe. 5.0-star rated on Google. Call for a free quote.",
  },
};
