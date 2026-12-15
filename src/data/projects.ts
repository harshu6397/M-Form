// Featured projects (large cards) — photos in src/assets/projects/<project>/
import prestigeCover from "@/assets/projects/prestige-park-grove/cover.webp";
import lloydsCover from "@/assets/projects/lloyds/cover.webp";
import googleCover from "@/assets/projects/google-campus/cover.webp";
import organoCover from "@/assets/projects/organo-damaragida/cover.webp";
import brahmacorpCover from "@/assets/projects/brahmacorp-business-park/cover.webp";
// Other projects (small cards) — one photo per project
import newKolkataSangamCover from "@/assets/projects/new-kolkata-sangam/cover.jpg";
import rubrickTripuraCover from "@/assets/projects/rubrick-tripura/cover.jpg";
import sublimisCover from "@/assets/projects/sublimis/cover.jpg";
import botanikaCover from "@/assets/projects/the-botanika/cover.jpg";
import fairfoxCover from "@/assets/projects/fairfox-eon-commercial-park/cover.jpg";
import siraspurCover from "@/assets/projects/siraspur-hospital-cpwd/cover.jpg";
import royalCasaCover from "@/assets/projects/royal-casa/cover.webp";
import laurusCover from "@/assets/projects/laurus-synthesis-rd-centre/cover.jpg";
import hlCityCover from "@/assets/projects/hl-city-group-housing/cover.jpg";
import nhaiWallCover from "@/assets/projects/retaining-wall-nhai/cover.jpg";

export type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

// `position` = which part of the photo stays visible when it is cropped (CSS object-position).
export type Project = { title: string; location: string; category: Category; image: string; position?: string; client?: string };

export const featuredProjects: Project[] = [
  { title: "Prestige Park Grove", location: "Bangalore, Karnataka", category: "Residential", image: prestigeCover.src, position: "center top" },
  { title: "LLOYDS", location: "Bangalore, Karnataka", category: "Residential", image: lloydsCover.src, client: "Lloyeds Realty Developers Ltd" },
  { title: "Google Campus", location: "Hyderabad, Telangana", category: "Commercial", image: googleCover.src, position: "35% center" },
  { title: "ORGANO DAMARAGIDA", location: "Damaragida", category: "Residential", image: organoCover.src, position: "25% center" },
  { title: "Brahmacorp Business Park", location: "Pune, Maharashtra", category: "Commercial", image: brahmacorpCover.src },
];

export const moreProjects: Project[] = [
  { title: "New Kolkata Sangam",          location: "Serampore, West Bengal",     category: "Residential",        image: newKolkataSangamCover.src },
  { title: "Rubrick Tripura",             location: "Hyderabad, Telangana",       category: "Residential",        image: rubrickTripuraCover.src },
  { title: "Sublimis",                    location: "Greater Noida West, UP",     category: "Residential",        image: sublimisCover.src },
  { title: "The Botanika",                location: "Hyderabad, Telangana",       category: "Residential",        image: botanikaCover.src },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                  category: "Commercial",         image: fairfoxCover.src },
  { title: "Siraspur Hospital — CPWD",    location: "Delhi",                      category: "Institutional",      image: siraspurCover.src },
  { title: "Royal Casa",                  location: "Coimbatore, Tamil Nadu",     category: "Institutional",      image: royalCasaCover.src },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",       category: "Institutional",      image: laurusCover.src },
  { title: "HL City Group Housing",       location: "Bahadurgarh, Haryana",       category: "Affordable Housing", image: hlCityCover.src },
  { title: "Retaining Wall — NHAI",       location: "Jodhpur, Rajasthan",         category: "Infrastructure",     image: nhaiWallCover.src },
];
