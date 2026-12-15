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

import type { StaticImageData } from "next/image";

export type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

// `position` = which part of the photo stays visible when it is cropped (CSS object-position).
export type Project = { title: string; location: string; category: Category; image: StaticImageData; position?: string; client?: string };

export const featuredProjects: Project[] = [
  { title: "Prestige Park Grove", location: "Bangalore, Karnataka", category: "Residential", image: prestigeCover, position: "center top" },
  { title: "LLOYDS", location: "Bangalore, Karnataka", category: "Residential", image: lloydsCover, client: "Lloyeds Realty Developers Ltd" },
  { title: "Google Campus", location: "Hyderabad, Telangana", category: "Commercial", image: googleCover, position: "35% center" },
  { title: "ORGANO DAMARAGIDA", location: "Damaragida", category: "Residential", image: organoCover, position: "25% center" },
  { title: "Brahmacorp Business Park", location: "Pune, Maharashtra", category: "Commercial", image: brahmacorpCover },
];

export const moreProjects: Project[] = [
  { title: "New Kolkata Sangam",          location: "Serampore, West Bengal",     category: "Residential",        image: newKolkataSangamCover },
  { title: "Rubrick Tripura",             location: "Hyderabad, Telangana",       category: "Residential",        image: rubrickTripuraCover },
  { title: "Sublimis",                    location: "Greater Noida West, UP",     category: "Residential",        image: sublimisCover },
  { title: "The Botanika",                location: "Hyderabad, Telangana",       category: "Residential",        image: botanikaCover },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                  category: "Commercial",         image: fairfoxCover },
  { title: "Siraspur Hospital — CPWD",    location: "Delhi",                      category: "Institutional",      image: siraspurCover },
  { title: "Royal Casa",                  location: "Coimbatore, Tamil Nadu",     category: "Institutional",      image: royalCasaCover },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",       category: "Institutional",      image: laurusCover },
  { title: "HL City Group Housing",       location: "Bahadurgarh, Haryana",       category: "Affordable Housing", image: hlCityCover },
  { title: "Retaining Wall — NHAI",       location: "Jodhpur, Rajasthan",         category: "Infrastructure",     image: nhaiWallCover },
];
