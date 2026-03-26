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
    { name: "Harjeet Drubra", rating: 5, text: "Ryan and his team are the best garden maintenance that I have used in the area. I have large gardens both front and back which Ryan has maintained for several years. He not only keeps the gardens looking great but is also excellent at …  ", date: "7 months ago" },
    { name: "Carol Hornsby", rating: 5, text: "Ryan and Sam came and planted out our two window boxes, two small tubs and pruned some bushes.  Delighted with their work and very reasonable rates. ", date: "7 years ago" },
    { name: "Julie Barton", rating: 5, text: "Ryan and his team have been looking after my garden for the past 18 months.  I'm very pleased with their work - they are punctual, having a regular day to visit and the garden always looks great after they have been. Good knowledge of …  ", date: "5 years ago" },
    { name: "Gary Singh", rating: 5, text: "All started well and they did a decent enough job. But I've been very disappointed with the level of service thereafter: …    Response from the owner a year agoI'm sorry we didn't manage to fulfil your expectations on this occasion Gary.  I can ass", date: "4 years ago" },
    { name: "Sonya Fesiak", rating: 5, text: "Since moving to the Uk 3 years ago, I have trusted PGM to maintain my garden to make it a fabulous place to relax in and entertain. Since then, I have moved to a new home with a much larger garden and everyone on the team was able to easily …  ", date: "3 years ago" },
    { name: "Matteo Scabbia", rating: 5, text: "Ryan and the team have regularly been looking after our garden for a year now. It is looking the best it ever has. The garden is now flourishing and looks tidy throughout the year. From hedge trimming and leaf clearance to careful and delicate care f", date: "4 years ago" },
    { name: "Rebecca Bennett", rating: 5, text: "For a long time we thought we were maintaining our garden to a passable level, but the extra help from Ryan and his team has made a massive difference! Thank you, can’t recommend highly enough. 5* ", date: "8 years ago" },
    { name: "Emma McDonald", rating: 5, text: "They provide maintence for my garden in Beaconsfield weekly. Very reliable and look after our garden well and have the knowledge to make suggestions. Not just mowing but ensuring plants and borders are tidy as well. Very polite team and always have a", date: "4 years ago" },
    { name: "Rowena Croft", rating: 5, text: "We have always wanted a garden that is beautiful and colourful all year round, and Ryan has done an amazing job of recommending plants and flowers that will do this for us. The garden looks brilliant now and I'm looking forward to watching it changin", date: "7 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Penn Garden Maintenance Ltd | Landscaper in High Wycombe",
    description: "Professional landscaper in High Wycombe. 5.0-star rated on Google. Call for a free quote.",
  },
};
