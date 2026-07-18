import { motion } from "framer-motion";
// First 3 featured — original project images
import project1Image from "@assets/generated_images/project-1.jpg";
import project2Image from "@assets/generated_images/project-2.jpg";
import project3Image from "@assets/generated_images/project-3.jpg";
// Small cards — user-uploaded formwork site photos
import siteA from "@assets/What_we_offer_3_1784359894822.jpg";
import siteB from "@assets/what__1784359894822.jpg";
import siteC from "@assets/what_we_offer_1784359894823.jpg";

type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

const categoryBadge: Record<Category, string> = {
  "Residential":        "bg-blue-600/80 text-blue-100",
  "Affordable Housing": "bg-emerald-600/80 text-emerald-100",
  "Commercial":         "bg-purple-600/80 text-purple-100",
  "Institutional":      "bg-amber-600/80 text-amber-100",
  "Infrastructure":     "bg-red-600/80 text-red-100",
  "Government Housing": "bg-teal-600/80 text-teal-100",
};

const featuredProjects: { title: string; location: string; category: Category; image: string; client?: string }[] = [
  { title: "YIIRS Hostel",  location: "Khammam, Telangana",        category: "Institutional",      image: project2Image, client: "SRR Projects Pvt Ltd" },
  { title: "Lloyeds",       location: "Bangalore, Karnataka",       category: "Residential",        image: project3Image, client: "Lloyeds Realty Developers Ltd" },
  { title: "APTIDCO",       location: "Vijayawada, Andhra Pradesh", category: "Government Housing", image: project1Image, client: "Government of Andhra Pradesh" },
];

const smallSiteImages = [siteA, siteB, siteC];

const moreProjects: { title: string; location: string; category: Category }[] = [
  { title: "New Kolkata Sangam",          location: "Serampore, West Bengal",     category: "Residential" },
  { title: "Rubrick Tripura",             location: "Hyderabad, Telangana",       category: "Residential" },
  { title: "Sublimis",                    location: "Greater Noida West, UP",     category: "Residential" },
  { title: "The Botanika",                location: "Hyderabad, Telangana",       category: "Residential" },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                  category: "Commercial" },
  { title: "Siraspur Hospital — CPWD",    location: "Delhi",                      category: "Institutional" },
  { title: "Royal Casa",                  location: "Coimbatore, Tamil Nadu",     category: "Institutional" },
  { title: "Brahmacorp Business Park",    location: "Pune, Maharashtra",          category: "Commercial" },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",      category: "Institutional" },
  { title: "HL City Group Housing",       location: "Bahadurgarh, Haryana",       category: "Affordable Housing" },
  { title: "Retaining Wall — NHAI",       location: "Jodhpur, Rajasthan",         category: "Infrastructure" },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[2px] w-10 bg-secondary" />
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">Project Showcase</h2>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground uppercase leading-tight">
              Forming the future skyline.
            </h3>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs md:text-right">
            14 landmark projects delivered across India — residential, commercial, institutional, and infrastructure.
          </p>
        </motion.div>

        {/* Featured top 3 with original project images */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group cursor-default"
            >
              <div className="relative h-[280px] overflow-hidden bg-black mb-3">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-secondary/50 transition-colors pointer-events-none" />
                <span className={`absolute top-3 left-3 text-[10px] font-display font-bold uppercase tracking-widest px-2 py-1 ${categoryBadge[project.category]}`}>
                  {project.category}
                </span>
              </div>
              <h4 className="text-xl font-display font-bold text-foreground uppercase mb-1 group-hover:text-secondary transition-colors">
                {project.title}
              </h4>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">{project.location}</p>
              {project.client && (
                <p className="text-muted-foreground/60 text-[10px] mt-0.5">{project.client}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Remaining 11 — compact grid using user-uploaded site photos */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {moreProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="group overflow-hidden border border-border hover:border-secondary/40 transition-colors duration-300 cursor-default"
            >
              <div className="relative h-32 overflow-hidden bg-black">
                <img
                  src={smallSiteImages[index % 3]}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className={`absolute top-2 left-2 text-[9px] font-display font-bold uppercase tracking-wide px-1.5 py-0.5 ${categoryBadge[project.category]}`}>
                  {project.category}
                </span>
              </div>
              <div className="p-3 bg-card">
                <h4 className="text-sm font-display font-bold text-foreground uppercase leading-snug mb-0.5 group-hover:text-secondary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-[10px] uppercase tracking-wider">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
