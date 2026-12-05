/**
 * Single source of truth for Rachel's Cleaning and Home Watch Services.
 * Edit this file to update name, phone, email, address, CTAs, and content.
 */
const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const site = {
  name: "Rachel's Cleaning and Home Watch Services",
  legalName: "Rachel's Cleaning and Home Watch Services LLC",
  tagline: "Professional Cleaning and Home Watch Services You Can Trust",
  owner: "Rachel Ryan",
  phone: "(239) 345-0000",
  phoneHref: "tel:+12393450000",
  email: "rachelscleaning123@gmail.com",
  emailHref: "mailto:rachelscleaning123@gmail.com",
  address: {
    line1: "San Carlos Park",
    line2: "Fort Myers, FL 33967",
    full: "San Carlos Park, Fort Myers, FL 33967",
    city: "Fort Myers",
    region: "FL",
    postalCode: "33967",
    country: "US",
  },
  serviceArea: "Fort Myers, San Carlos Park, and Southwest Florida",
  url: "https://rachelscleaningswfl.com",
  cta: {
    primary: "Request A Quote",
    call: "Call Now",
  },
  nav: [
    { label: "Home", href: base },
    { label: "Cleaning Services", href: `${base}#services` },
    { label: "Commercial", href: `${base}#commercial` },
    { label: "About Us", href: `${base}#about` },
    { label: "Meet Rachel", href: `${base}meet-rachel/` },
    { label: "Contact Us", href: `${base}#contact` },
  ],
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-81.85%2C26.42%2C-81.75%2C26.52&layer=mapnik&marker=26.47%2C-81.80",
  mapLink:
    "https://www.openstreetmap.org/?mlat=26.47&mlon=-81.80#map=13/26.47/-81.80",
  images: {
    hero: `${base}images/kitchen-dark-cabinets.jpg`,
    og: `${base}images/kitchen-dark-cabinets.jpg`,
    about: `${base}images/kitchen-white-peonies.jpg`,
    portrait: `${base}images/rachel-bio-square.jpg`,
    bioPortrait: `${base}images/rachel-bio-portrait.jpg`,
    bioPortraitWebp: `${base}images/rachel-bio-portrait.webp`,
    feature: `${base}images/living-dining-open.jpg`,
    featureAlt: `${base}images/living-room-modern.jpg`,
    exterior: `${base}images/home-exterior-dusk.jpg`,
    texture: `${base}images/texture-soft-light.jpg`,
  },
} as const;

export const bio = {
  eyebrow: "Local Mom and Owner",
  caption: "Owner",
  paragraphs: [
    "Hi, I'm Rachel Ryan, a local mom and the owner of Rachel's Cleaning and Home Watch Services. I started this business as a way to take care of myself and my daughter, and in just a few short years it has grown into a team. I still work right alongside my crew and stay involved in the day-to-day operations.",
    "I focus on using the safest products that are also the most effective. Cleaning isn't just a job for me. It's something I take real pride in, and nothing beats seeing my customers happy.",
    "I'm proud to run a women-owned business, and I treat every home like it's my own. My clients tell me they notice that in the details. Whether your house is full of kids, pets, or both, I use products that are safe for your whole family. Along with regular and deep cleaning, we offer home watch, so your home is looked after while you're away.",
    "I'm based in Fort Myers and travel to the surrounding areas. If you'd like to set up an appointment, please reach out. I'd love to help.",
  ],
} as const;

// Highlights and quotes are taken only from real Google reviews for this business.
// "Sends photos when the job is done" and "On time, honest and trustworthy"
// were not kept because they were not supported by the reviews we could verify.
export const clientHighlights = [
  "Incredible attention to detail",
  "Treats your home like her own",
  "Great with kids and pets",
  "Fast, friendly, and efficient",
  "Exceeds expectations and earns repeat business",
] as const;

export const googleReviews = [
  {
    quote:
      "Rachel far exceeded our expectations and will earn our repeated business!! Even our kids were so excited to see their rooms.",
    name: "Catie W.",
  },
  {
    quote:
      "There is such attention to detail. It's almost as if she were cleaning her own home.",
    name: "Mariah S.",
  },
  {
    quote:
      "Rachel has been cleaning my house and I have 2 active hairy dogs. Her cleaning has been perfection.",
    name: "Elaine G.",
  },
] as const;

// Verified 2026-12-05 on Google Maps (opened the listing):
// name "Rachels Cleaning And Home Watch Services LLC", phone (239) 345-0000,
// address 18584 Miami Blvd, Fort Myers, FL 33967, women-owned, website rachelscleaningswfl.com.
// Rating 5.0 was shown on the Google Maps listing. No review count was shown there,
// so googleReviewCount is omitted on purpose.
export const googleListing = {
  url: "https://www.google.com/maps/place/?q=place_id:ChIJj2RAiO4X24gRgUHcPSHA0K4",
  placeId: "ChIJj2RAiO4X24gRgUHcPSHA0K4",
  rating: "5.0",
  ratingSource: "Google Maps",
} as const;

export const services = [
  {
    id: "regular-maintenance",
    title: "Regular Maintenance Cleaning",
    description:
      "Weekly, biweekly, or monthly recurring cleaning that keeps your home consistently clean.",
    details:
      "Regular maintenance cleaning is our recurring service for homes that need to stay consistently clean—weekly, biweekly, or monthly. Each visit covers the rooms and surfaces that collect everyday dust and use, so your home stays fresh between deeper seasonal cleans. Tell us how often you would like us to come, and we will build a schedule that fits your household.",
    includes: [
      "Dust surfaces, furniture, ceiling fans, and baseboards",
      "Vacuum and mop all floors",
      "Clean and sanitize kitchen counters, sink, stovetop, and appliance exteriors",
      "Clean and disinfect bathrooms (toilets, tubs, showers, sinks, mirrors)",
      "Wipe light switches, door handles, and high-touch areas",
      "Make beds and tidy living areas",
      "Empty trash and replace liners",
    ],
    frequency: "Weekly · Biweekly · Monthly",
    image: `${base}images/kitchen-white-peonies.jpg`,
    accent: "pink" as const,
    category: "residential" as const,
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "A detailed top-to-bottom clean for a truly spotless home—ideal when you want every surface refreshed.",
    details:
      "Our deep cleaning service goes beyond the surface to eliminate dust, grime, and allergens from every corner of your home. We meticulously clean behind appliances, inside cabinets, and all those hard-to-reach spots that regular cleaning misses.",
    includes: [
      "Complete sanitization of all surfaces",
      "Behind and under appliance cleaning",
      "Detailed baseboard and trim cleaning",
      "Window sill and track cleaning",
      "Light fixture and fan cleaning",
    ],
    image: `${base}images/kitchen-cabinets-open.jpg`,
    accent: "white" as const,
    category: "residential" as const,
  },
  {
    id: "rental-move-out",
    title: "Rental Move-Out Cleaning",
    description:
      "Thorough cleaning for rental properties so homes are ready for new tenants and inspections.",
    details:
      "Our rental move-out cleaning is designed to help landlords and tenants pass inspections with confidence. We leave kitchens, baths, floors, and living areas thoroughly cleaned so the property is ready for the next occupant.",
    includes: [
      "Kitchen appliances, counters, and cabinets wiped clean",
      "Bathroom deep clean and sanitation",
      "Floor vacuuming, sweeping, and mopping",
      "Dusting of surfaces, baseboards, and fixtures",
      "Trash removal and final walkthrough presentation",
    ],
    image: `${base}images/floors-polished.jpg`,
    accent: "pink" as const,
    category: "residential" as const,
  },
  {
    id: "new-construction",
    title: "New Construction Cleaning",
    description:
      "Post-construction cleanup that clears dust and debris so new spaces are move-in ready.",
    details:
      "Our new construction cleaning service is designed to remove dust, debris, and residue left behind after construction or renovation. We ensure your space is clean, safe, and move-in ready by carefully handling every surface and detail.",
    includes: [
      "Removal of construction dust from all surfaces",
      "Cleaning of floors, walls, and baseboards",
      "Window, glass, and frame cleaning",
      "Detailed cleaning of kitchens and bathrooms",
      "Light fixture, vent, and ceiling fan dusting",
    ],
    image: `${base}images/before-after-hallway.jpg`,
    accent: "white" as const,
    category: "residential" as const,
  },
  {
    id: "eviction-cleanouts",
    title: "Eviction Cleanouts",
    description:
      "Fast, efficient cleanouts for vacated properties so you can turn units around quickly.",
    details:
      "Our eviction cleanout service is designed to quickly restore your property after a tenant move-out. We remove leftover items, clean thoroughly, and prepare the space for new occupants—saving you time and hassle.",
    includes: [
      "Removal of trash, debris, and unwanted items",
      "Deep cleaning of kitchens and bathrooms",
      "Floor cleaning (vacuuming, sweeping, mopping)",
      "Dusting of surfaces, baseboards, and fixtures",
      "Spot cleaning of walls, doors, and high-touch areas",
    ],
    image: `${base}images/detail-ceiling-fan-dust.jpg`,
    accent: "pink" as const,
    category: "residential" as const,
  },
  {
    id: "airbnb-cleaning",
    title: "Airbnb Cleaning",
    description:
      "Reliable turnover cleaning for vacation rentals—guest-ready between every stay.",
    details:
      "Our Airbnb cleaning service is designed for fast, reliable turnovers between guests. We ensure your property is spotless, sanitized, and perfectly prepared to deliver a 5-star experience every time.",
    includes: [
      "Complete cleaning of all rooms and guest areas",
      "Bed making and fresh linen setup",
      "Bathroom sanitization and restocking essentials",
      "Kitchen cleaning and surface disinfection",
      "Trash removal and final presentation check",
    ],
    image: `${base}images/bedroom-beach-turnover.jpg`,
    accent: "white" as const,
    category: "residential" as const,
  },
  {
    id: "airbnb-management",
    title: "Airbnb Management Support",
    description:
      "Cleaning-focused support that keeps listings looking sharp with less day-to-day stress.",
    details:
      "Our Airbnb management support is designed to take the stress out of hosting. From maintaining your property to ensuring it’s always guest-ready, we handle the cleaning details so you can enjoy consistent bookings and better reviews.",
    includes: [
      "Regular property cleaning and upkeep",
      "Guest-ready setup and presentation",
      "Coordination of cleaning schedules",
      "Monitoring property condition between stays",
      "Quick turnaround support for new bookings",
    ],
    image: `${base}images/bedroom-made.jpg`,
    accent: "pink" as const,
    category: "residential" as const,
  },
  {
    id: "ozone-cleaning",
    title: "Ozone Cleaning",
    description:
      "Advanced ozone treatment to neutralize odors and help purify indoor spaces.",
    details:
      "Our ozone cleaning service provides advanced odor removal and deep sanitization for your space. Using ozone technology, we eliminate bacteria, viruses, smoke, and stubborn odors at the source—leaving your environment fresh, clean, and purified.",
    includes: [
      "Odor removal from smoke, pets, and mold",
      "Air and surface disinfection",
      "Treatment of rooms, furniture, and fabrics",
      "Elimination of bacteria and airborne contaminants",
      "Safe and effective deep purification process",
    ],
    image: `${base}images/bathroom-modern.jpg`,
    accent: "white" as const,
    category: "residential" as const,
  },
  {
    id: "carpet-shampooing",
    title: "Carpet Shampooing",
    description:
      "Deep carpet shampooing that lifts dirt, stains, and odors for fresher, softer floors.",
    details:
      "Our carpet shampooing service delivers a professional deep clean for homes that need more than a surface vacuum. We pre-treat stains, extract embedded dirt, and target pet odors and high-traffic areas so carpets look and feel refreshed. Ideal for everyday upkeep, seasonal refreshes, and rental turnovers when floors need to impress.",
    includes: [
      "Pre-treatment of stains and high-traffic soil",
      "Deep shampoo extraction for a thorough clean",
      "Pet odor treatment for carpets and rugs",
      "Focused care for hallways, living rooms, and other busy areas",
      "Faster dry time with careful furniture and floor protection",
    ],
    image: `${base}images/floors-polished.jpg`,
    accent: "pink" as const,
    category: "residential" as const,
  },
  {
    id: "office-cleaning",
    title: "Office Cleaning",
    description:
      "Professional commercial cleaning that keeps workspaces fresh, tidy, and welcoming.",
    details:
      "Our office cleaning service is designed to keep your workspace clean, organized, and professional. We ensure a hygienic environment for your team and clients, helping improve productivity and create a positive impression.",
    includes: [
      "Cleaning of desks, workstations, and common areas",
      "Floor care (vacuuming, sweeping, mopping)",
      "Restroom cleaning and sanitization",
      "Trash removal and bin management",
      "Disinfection of high-touch surfaces (doors, handles, switches)",
    ],
    image: `${base}images/office-cleaning.jpg`,
    accent: "pink" as const,
    category: "commercial" as const,
  },
  {
    id: "general-commercial-cleaning",
    title: "General Commercial Cleaning",
    description:
      "Reliable, high-quality cleaning services tailored for businesses, ensuring a professional environment.",
    details:
      "Our general commercial cleaning service is tailored for businesses that need a consistently clean, professional environment. We customize schedules and scopes so offices, retail spaces, and other commercial properties stay presentation-ready for staff and customers.",
    includes: [
      "Customized cleaning plans for your business",
      "Floor care (vacuuming, sweeping, mopping)",
      "Restroom cleaning and sanitization",
      "Kitchenette and break-room upkeep",
      "Trash removal and high-touch surface disinfection",
    ],
    image: `${base}images/living-room-modern.jpg`,
    accent: "white" as const,
    category: "commercial" as const,
  },
] as const;


export const residentialServices = services.filter(
  (service) => service.category === "residential",
);

export const commercialServices = services.filter(
  (service) => service.category === "commercial",
);

export const aboutHighlights = [
  "Customized Cleaning Plans",
  "Trained and Trusted Professionals",
  "Reliable Local Southwest Florida Team",
  "Eco-Conscious Products Available",
] as const;

export const stats = [
  { value: "500+", label: "Homes Cleaned" },
  { value: "9+", label: "Service Types" },
  { value: "5★", label: "Client Reviews" },
  { value: "SWFL", label: "Local and Trusted" },
] as const;

export const gallery = [
  {
    src: `${base}images/lanai-patio.jpg`,
    alt: "Screened lanai ready for guests",
  },
  {
    src: `${base}images/dining-water-view.jpg`,
    alt: "Dining room with water view",
  },
  {
    src: `${base}images/bathroom-modern.jpg`,
    alt: "Freshly staged modern bathroom",
  },
  {
    src: `${base}images/home-exterior-front.jpg`,
    alt: "Southwest Florida home exterior",
  },
] as const;

export const faqs = [
  {
    question: "What's included in your cleaning service?",
    answer:
      "Our standard service covers dusting, vacuuming, mopping, kitchen surfaces, and bathroom sanitation. We tailor each visit to your home and priorities.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer:
      "No—we bring professional-grade supplies and equipment. Prefer specific products? Just let us know when you book.",
  },
  {
    question: "How long does a typical cleaning take?",
    answer:
      "Most homes take 2–4 hours depending on size, condition, and service type. Deep cleans and move-outs may take longer.",
  },
  {
    question: "Can I schedule recurring cleanings?",
    answer:
      "Absolutely. Weekly, bi-weekly, and monthly schedules are available so your home stays consistently fresh.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We proudly serve Fort Myers, San Carlos Park, and surrounding Southwest Florida communities. Call us to confirm your address.",
  },
] as const;

export const testimonials = [
  {
    name: "Emma",
    quote:
      "Rachel's team was efficient and left my home spotless. Highly recommend!",
  },
  {
    name: "Olivia",
    quote:
      "The results were fantastic, and the team was so friendly. Will definitely book again!",
  },
  {
    name: "Ava",
    quote: "They made my home feel brand new. Thank you!",
  },
  {
    name: "Sophia",
    quote:
      "Wonderful experience! The cleaning crew was professional and thorough. I'll be using their services again soon!",
  },
  {
    name: "Isabella",
    quote:
      "I've been using their cleaning service for the past six months, and I couldn't be happier! The team is always on time, professional, and thorough.",
  },
  {
    name: "Mia",
    quote:
      "From booking to cleaning, the process was smooth and hassle-free. The results were amazing, and I'm so happy with the service.",
  },
] as const;
