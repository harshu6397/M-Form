import { motion } from "framer-motion";
import { ProjectGallery, type ProjectPhoto } from "./project-gallery";
// Featured projects
import googleCover from "@assets/enhanced-projects/google-campus/campus-cover.jpg";
import googleExterior from "@assets/enhanced-projects/google-campus/campus-exterior.jpg";
import googleFacade from "@assets/enhanced-projects/google-campus/curved-facade.jpg";
import googleFormwork from "@assets/enhanced-projects/google-campus/circular-formwork.jpg";
import prestigeCover from "@assets/enhanced-projects/prestige-park-grove/building-cover.jpg";
import prestigeFacade from "@assets/enhanced-projects/prestige-park-grove/tower-facade.jpg";
import prestigeTowers from "@assets/enhanced-projects/prestige-park-grove/twin-towers.jpg";
import prestigeGarden from "@assets/enhanced-projects/prestige-park-grove/tower-garden-view.jpg";
import lloydsCover from "@assets/enhanced-projects/lloyds/exterior-cover.jpg";
import lloydsWide from "@assets/enhanced-projects/lloyds/exterior-wide.jpg";
import lloydsTeam from "@assets/enhanced-projects/lloyds/installation-team.jpg";
import lloydsSlab from "@assets/enhanced-projects/lloyds/slab-overview.jpg";
import lloydsDetail from "@assets/enhanced-projects/lloyds/slab-detail.jpg";
import lloydsFacade from "@assets/enhanced-projects/lloyds/facade-view.jpg";
import lloydsFacadeDetail from "@assets/enhanced-projects/lloyds/facade-detail.jpg";
// Small cards — user-uploaded project photos (one per project)
import smallImg1  from "@assets/projects_1784363875721.jpg";
import smallImg2  from "@assets/projects2_1784363875721.jpg";
import smallImg3  from "@assets/projects3_1784363875721.jpg";
import smallImg4  from "@assets/projects4_1784363875720.jpg";
import smallImg5  from "@assets/projects5_1784363875720.jpg";
import smallImg6  from "@assets/projects6_1784363875720.jpg";
import smallImg7  from "@assets/projects8_1784363875720.jpg";
import smallImg8  from "@assets/projectss9_1784363875719.jpg";
import smallImg9  from "@assets/projects10_1784363875719.jpg";
import smallImg10 from "@assets/projects11_1784363875719.jpg";
import smallImg11 from "@assets/projects12_1784363875718.jpg";

type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

const categoryBadge: Record<Category, string> = {
  "Residential":        "bg-blue-600/90 text-blue-50",
  "Affordable Housing": "bg-sky-700/90 text-sky-50",
  "Commercial":         "bg-indigo-700/90 text-indigo-50",
  "Institutional":      "bg-blue-800/90 text-blue-50",
  "Infrastructure":     "bg-slate-700/90 text-slate-50",
  "Government Housing": "bg-cyan-800/90 text-cyan-50",
};

const googlePhotos: ProjectPhoto[] = [
  { src: googleCover, description: "Wide view of the campus under construction", position: "35% center" },
  { src: googleExterior, description: "Curved campus exterior and tower crane", position: "center 45%" },
  { src: googleFacade, description: "Cylindrical facade with circular openings", position: "center 55%" },
  { src: googleFormwork, description: "Aluminium formwork for a circular opening", position: "center 58%" },
];

const prestigePhotos: ProjectPhoto[] = [
  { src: prestigeCover, description: "Building construction and upper-level formwork", position: "65% center" },
  { src: prestigeFacade, description: "High-rise facade and tower crane", position: "center top" },
  { src: prestigeTowers, description: "Twin towers under construction" },
  { src: prestigeGarden, description: "Tower and formwork viewed from the landscaped grounds", position: "center top" },
];

const lloydsPhotos: ProjectPhoto[] = [
  { src: lloydsCover, description: "Exterior aluminium formwork installation" },
  { src: lloydsWide, description: "Wide view of the building formwork", position: "35% center" },
  { src: lloydsTeam, description: "Site team installing panels and reinforcement", position: "center 30%" },
  { src: lloydsSlab, description: "Slab reinforcement and surrounding site" },
  { src: lloydsDetail, description: "Slab-edge formwork and reinforcement detail" },
  { src: lloydsFacade, description: "Facade panels and working platforms", position: "center 45%" },
  { src: lloydsFacadeDetail, description: "Close view of the facade formwork", position: "center 48%" },
];

const featuredProjects: { title: string; location: string; category: Category; image: string; client?: string; photos?: ProjectPhoto[] }[] = [
  { title: "Prestige Park Grove", location: "Bangalore, Karnataka", category: "Residential", image: prestigeCover, photos: prestigePhotos },
  { title: "LLOYDS",        location: "Bangalore, Karnataka",       category: "Residential",        image: lloydsCover, client: "Lloyeds Realty Developers Ltd", photos: lloydsPhotos },
  { title: "Google Campus", location: "Hyderabad, Telangana", category: "Commercial", image: googleCover, photos: googlePhotos },
];

const moreProjects: { title: string; location: string; category: Category; image: string }[] = [
  { title: "New Kolkata Sangam",          location: "Serampore, West Bengal",     category: "Residential",        image: smallImg1  },
  { title: "Rubrick Tripura",             location: "Hyderabad, Telangana",       category: "Residential",        image: smallImg2  },
  { title: "Sublimis",                    location: "Greater Noida West, UP",     category: "Residential",        image: smallImg3  },
  { title: "The Botanika",                location: "Hyderabad, Telangana",       category: "Residential",        image: smallImg4  },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                  category: "Commercial",         image: smallImg5  },
  { title: "Siraspur Hospital — CPWD",    location: "Delhi",                      category: "Institutional",      image: smallImg6  },
  { title: "Royal Casa",                  location: "Coimbatore, Tamil Nadu",     category: "Institutional",      image: smallImg7  },
  { title: "Brahmacorp Business Park",    location: "Pune, Maharashtra",          category: "Commercial",         image: smallImg8  },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",      category: "Institutional",      image: smallImg9  },
  { title: "HL City Group Housing",       location: "Bahadurgarh, Haryana",       category: "Affordable Housing", image: smallImg10 },
  { title: "Retaining Wall — NHAI",       location: "Jodhpur, Rajasthan",         category: "Infrastructure",     image: smallImg11 },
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

        {/* Featured top 3 */}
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
              {project.photos ? (
                <ProjectGallery title={project.title} photos={project.photos} category={project.category} badgeClassName={categoryBadge[project.category]} />
              ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black mb-3">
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
              )}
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

        {/* Remaining 11 — compact grid with individual project photos */}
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
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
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
