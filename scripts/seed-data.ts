// Website content as it was before the admin panel, used to fill a fresh database.
// Generated from the old src/data/*.ts files. Image values are paths under src/assets.

// ---- from src/data/about.tsx
// "Why choose us" cards in the About section.
export const reasons = [
  {
    icon: 'Lightbulb',
    title: "Fresh Minds, Creative Solutions",
    description: "Innovative thinking and creative problem-solving at every stage of your project.",
  },
  {
    icon: 'Sparkles',
    title: "Innovation Always Welcome",
    description: "We continuously evolve our approach, staying ahead of industry advancements.",
  },
  {
    icon: 'Users',
    title: "Client-Centred Approach",
    description: "Your goals drive everything — we align our solutions with your exact project vision.",
  },
  {
    icon: 'Trophy',
    title: "Excellence in Every Project",
    description: "Our highest standards of quality and precision, delivered on time, every time.",
  },
];

// ---- from src/data/services.tsx
// Services section cards, shown in this order.
export const services = [
  {
    icon: 'HardHat',
    number: "01",
    title: "On-Site Technical Assistance",
    image: 'services/onsite-technical-assistance.webp',
    imageAlt: "Aluminium formwork panels and prop supports installed on a construction slab",
    description:
      "Our site technicians are hands-on throughout your project lifecycle — guiding your team on component codes, receiving materials, and ensuring the safest, most efficient use of our equipment. From erection and casting to stripping and shifting, we work alongside you to achieve your desired casting cycle.",
  },
  {
    icon: 'BookOpen',
    number: "02",
    title: "Demonstration & Training",
    image: 'services/demonstration-training.webp',
    imageAlt: "Fully assembled aluminium formwork mock-up structure in a training facility",
    description:
      "We provide dedicated mock-up arrangements for a thorough, hands-on understanding of our system before work begins. Training is conducted at our demonstration facilities or directly at your site, giving every team member the knowledge and confidence to work safely with our equipment.",
  },
  {
    icon: 'Cpu',
    number: "03",
    title: "Technical Design & Planning",
    image: 'services/technical-design-planning.webp',
    imageAlt: "Organised aluminium formwork panels in a production facility",
    description:
      "On receipt of your GFC drawings, our designers overlay structural and architectural drawings to prepare a precise Shell Plan — eliminating dimensional gaps and freezing all concrete features. Once approved, we proceed with detailed modular and formwork assembly drawings, ensuring complete accuracy before panels reach your site.",
  },
];

// ---- from src/data/team.tsx
// Leadership section, shown in this order.
export const directors = [
  { name: "Pravin Karna",      title: "Co-founder & Chairman",       initials: "PK", image: 'team/pravin-karna.webp' },
  { name: "Anil Jha Bhardwaj", title: "Co-founder & COO",            initials: "AJ", image: 'team/anil-jha-bhardwaj.webp' },
  { name: "Tridib Kalita",     title: "Director Sales",              initials: "TK", image: 'team/tridib-kalita.webp' },
  { name: "Jitender Dass",     title: "Director",                    initials: "JD", image: 'team/jitender-dass.webp' },
  { name: "Upasna Raj",        title: "Head- Projects & Planning",   initials: "UR", image: 'team/upasna-raj.webp' },
  { name: "Ravinder Kumar",    title: "Head - Production Planning",  initials: "RK", image: 'team/ravinder-kumar.webp' },
];

// "Legal & Consultancy Team" box under the leadership photos.
export const consultancy = [
  {
    group: "Legal",
    icon: 'Scale',
    members: ["Advocate K.C. Dixit", "Advocate Ashok Chikara"],
  },
  {
    group: "Chartered Accountants",
    icon: 'Calculator',
    members: ["CA Supriya Sharma"],
  },
  {
    group: "Women Cell",
    icon: 'Users',
    members: ["Advocate Ranjna Dass"],
  },
];

// ---- from src/data/clients.ts
// Clients shown with a logo. `dark: true` puts the logo on a dark tile.
export const logoClients = [
  { name: "VCN Developers & Builders", logo: 'clients/vcn-developers.webp', dark: false },
  { name: "Smart World", logo: 'clients/smart-world.webp', dark: false },
  { name: "T&T – Built on Values", logo: 'clients/tnt.webp', dark: true },
  { name: "SVS Projects India Pvt Ltd", logo: 'clients/svs-projects.webp', dark: true },
  { name: "Shapoorji Pallonji", logo: 'clients/shapoorji-pallonji.webp', dark: false },
];

// Clients shown as text only (no logo file yet).
export const textClients = [
  "L&T Construction",
  "Leighton India",
  "CRC Builders, Noida",
  "CTC Projects Pvt Ltd",
  "SRR Builders, Hyderabad",
  "Lloyeds Realty Developers Ltd",
];

// ---- from src/data/projects.ts
// Featured projects (large cards) — photos in src/assets/projects/<project>/
// Other projects (small cards) — one photo per project



// `position` = which part of the photo stays visible when it is cropped (CSS object-position).

export const featuredProjects = [
  { title: "Prestige Park Grove", location: "Bangalore, Karnataka", category: "Residential", image: 'projects/prestige-park-grove/cover.webp', position: "center top" },
  { title: "LLOYDS", location: "Bangalore, Karnataka", category: "Residential", image: 'projects/lloyds/cover.webp', client: "Lloyeds Realty Developers Ltd" },
  { title: "Google Campus", location: "Hyderabad, Telangana", category: "Commercial", image: 'projects/google-campus/cover.webp', position: "35% center" },
  { title: "ORGANO DAMARAGIDA", location: "Damaragida", category: "Residential", image: 'projects/organo-damaragida/cover.webp', position: "25% center" },
  { title: "Brahmacorp Business Park", location: "Pune, Maharashtra", category: "Commercial", image: 'projects/brahmacorp-business-park/cover.webp' },
];

export const moreProjects = [
  { title: "New Kolkata Sangam",          location: "Serampore, West Bengal",     category: "Residential",        image: 'projects/new-kolkata-sangam/cover.jpg' },
  { title: "Rubrick Tripura",             location: "Hyderabad, Telangana",       category: "Residential",        image: 'projects/rubrick-tripura/cover.jpg' },
  { title: "Sublimis",                    location: "Greater Noida West, UP",     category: "Residential",        image: 'projects/sublimis/cover.jpg' },
  { title: "The Botanika",                location: "Hyderabad, Telangana",       category: "Residential",        image: 'projects/the-botanika/cover.jpg' },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                  category: "Commercial",         image: 'projects/fairfox-eon-commercial-park/cover.jpg' },
  { title: "Siraspur Hospital — CPWD",    location: "Delhi",                      category: "Institutional",      image: 'projects/siraspur-hospital-cpwd/cover.jpg' },
  { title: "Royal Casa",                  location: "Coimbatore, Tamil Nadu",     category: "Institutional",      image: 'projects/royal-casa/cover.webp' },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",       category: "Institutional",      image: 'projects/laurus-synthesis-rd-centre/cover.jpg' },
  { title: "HL City Group Housing",       location: "Bahadurgarh, Haryana",       category: "Affordable Housing", image: 'projects/hl-city-group-housing/cover.jpg' },
  { title: "Retaining Wall — NHAI",       location: "Jodhpur, Rajasthan",         category: "Infrastructure",     image: 'projects/retaining-wall-nhai/cover.jpg' },
];

// ---- from src/data/company.ts
// Company contact details used in the Contact section and the footer.
export const company = {
  email: "msales@mformindia.org",
  phone: {
    display: "+91 83840 86161",
    tel: "+918384086161",
  },
  // Each entry is one line of the address in the Contact section.
  addressLines: [
    "Survey No.252/E, Khata No-181",
    "Industrial Plot, Annaram,",
    "Sangareddy District, Hyderabad, Telangana -- 500043",
  ],
  shortAddress: "Annaram, Telangana, India",
  workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM",
  established: "2019",
};
