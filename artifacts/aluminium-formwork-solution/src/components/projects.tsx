import { motion } from "framer-motion";
import imgResidential    from "@assets/generated_images/proj-residential.jpg";
import imgInstitutional  from "@assets/generated_images/proj-institutional.jpg";
import imgGovtHousing    from "@assets/generated_images/proj-government-housing.jpg";
import imgCommercial     from "@assets/generated_images/proj-commercial.jpg";
import imgInfrastructure from "@assets/generated_images/proj-infrastructure.jpg";
import imgAffordable     from "@assets/generated_images/proj-affordable.jpg";

type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

const categoryStyle: Record<Category, { badge: string; accent: string; img: string }> = {
  "Residential":        { badge: "bg-blue-600/80 text-blue-100",      accent: "from-blue-900/50",    img: imgResidential },
  "Affordable Housing": { badge: "bg-emerald-600/80 text-emerald-100", accent: "from-emerald-900/50", img: imgAffordable },
  "Commercial":         { badge: "bg-purple-600/80 text-purple-100",   accent: "from-purple-900/50",  img: imgCommercial },
  "Institutional":      { badge: "bg-amber-600/80 text-amber-100",     accent: "from-amber-900/50",   img: imgInstitutional },
  "Infrastructure":     { badge: "bg-red-600/80 text-red-100",         accent: "from-red-900/50",     img: imgInfrastructure },
  "Government Housing": { badge: "bg-teal-600/80 text-teal-100",       accent: "from-teal-900/50",    img: imgGovtHousing },
};

const projects: { title: string; location: string; category: Category }[] = [
  { title: "YIIRS Hostel",              location: "Khammam, Telangana",          category: "Institutional" },
  { title: "Lloyeds",                   location: "Bangalore, Karnataka",         category: "Residential" },
  { title: "APTIDCO",                   location: "Vijayawada, Andhra Pradesh",   category: "Government Housing" },
  { title: "New Kolkata Sangam",        location: "Serampore, West Bengal",       category: "Residential" },
  { title: "Rubrick Tripura",           location: "Hyderabad, Telangana",         category: "Residential" },
  { title: "Sublimis",                  location: "Greater Noida West, UP",       category: "Residential" },
  { title: "The Botanika",              location: "Hyderabad, Telangana",         category: "Residential" },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP",                 category: "Commercial" },
  { title: "Siraspur Hospital — CPWD", location: "Delhi",                         category: "Institutional" },
  { title: "Royal Casa",               location: "Coimbatore, Tamil Nadu",        category: "Institutional" },
  { title: "Brahmacorp Business Park", location: "Pune, Maharashtra",             category: "Commercial" },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana",      category: "Institutional" },
  { title: "HL City Group Housing",    location: "Bahadurgarh, Haryana",          category: "Affordable Housing" },
  { title: "Retaining Wall — NHAI",   location: "Jodhpur, Rajasthan",             category: "Infrastructure" },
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
            {projects.length} landmark projects delivered across India — residential, commercial, institutional, and infrastructure.
          </p>
        </motion.div>

        {/* Featured top 3 */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">
          {projects.slice(0, 3).map((project, index) => {
            const style = categoryStyle[project.category];
            return (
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
                    src={style.img}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${style.accent} to-transparent opacity-60`} />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-secondary/50 transition-colors pointer-events-none" />
                  <span className={`absolute top-3 left-3 text-[10px] font-display font-bold uppercase tracking-widest px-2 py-1 ${style.badge}`}>
                    {project.category}
                  </span>
                </div>
                <h4 className="text-xl font-display font-bold text-foreground uppercase mb-1 group-hover:text-secondary transition-colors">{project.title}</h4>
                <p className="text-muted-foreground text-xs uppercase tracking-wider">{project.location}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Remaining 11 — compact grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.slice(3).map((project, index) => {
            const style = categoryStyle[project.category];
            return (
              <motion.div
                key={index + 3}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className="group overflow-hidden border border-border hover:border-secondary/40 transition-colors duration-300 cursor-default"
              >
                <div className="relative h-32 overflow-hidden bg-black">
                  <img
                    src={style.img}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${style.accent} to-transparent opacity-65`} />
                  <span className={`absolute top-2 left-2 text-[9px] font-display font-bold uppercase tracking-wide px-1.5 py-0.5 ${style.badge}`}>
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
            );
          })}
        </div>

      </div>
    </section>
  );
}
