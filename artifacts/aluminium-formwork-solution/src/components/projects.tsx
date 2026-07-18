import { motion } from "framer-motion";
import project1Image from "@assets/generated_images/project-1.jpg";
import project2Image from "@assets/generated_images/project-2.jpg";
import project3Image from "@assets/generated_images/project-3.jpg";

type Category = "Residential" | "Affordable Housing" | "Commercial" | "Institutional" | "Infrastructure" | "Government Housing";

const projects: { title: string; location: string; category: Category; image: typeof project1Image }[] = [
  { title: "YIIRS Hostel", location: "Khammam, Telangana", category: "Institutional", image: project2Image },
  { title: "Lloyeds", location: "Bangalore, Karnataka", category: "Residential", image: project3Image },
  { title: "APTIDCO", location: "Vijayawada, Andhra Pradesh", category: "Government Housing", image: project1Image },
  { title: "New Kolkata Sangam", location: "Serampore, West Bengal", category: "Residential", image: project2Image },
  { title: "Rubrick Tripura", location: "Hyderabad, Telangana", category: "Residential", image: project3Image },
  { title: "Sublimis", location: "Greater Noida West, UP", category: "Residential", image: project1Image },
  { title: "The Botanika", location: "Hyderabad, Telangana", category: "Residential", image: project2Image },
  { title: "Fairfox EON Commercial Park", location: "Noida, UP", category: "Commercial", image: project3Image },
  { title: "Siraspur Hospital — CPWD", location: "Delhi", category: "Institutional", image: project1Image },
  { title: "Royal Casa", location: "Coimbatore, Tamil Nadu", category: "Institutional", image: project2Image },
  { title: "Brahmacorp Business Park", location: "Pune, Maharashtra", category: "Commercial", image: project3Image },
  { title: "Laurus Synthesis R&D Centre", location: "Hyderabad, Telangana", category: "Institutional", image: project1Image },
  { title: "HL City Group Housing", location: "Bahadurgarh, Haryana", category: "Affordable Housing", image: project2Image },
  { title: "Retaining Wall — NHAI", location: "Jodhpur, Rajasthan", category: "Infrastructure", image: project3Image },
];

const categoryColors: Record<Category, string> = {
  "Residential":       "bg-blue-900/60 text-blue-300 border-blue-700/50",
  "Affordable Housing":"bg-green-900/60 text-green-300 border-green-700/50",
  "Commercial":        "bg-purple-900/60 text-purple-300 border-purple-700/50",
  "Institutional":     "bg-amber-900/60 text-amber-300 border-amber-700/50",
  "Infrastructure":    "bg-red-900/60 text-red-300 border-red-700/50",
  "Government Housing":"bg-teal-900/60 text-teal-300 border-teal-700/50",
};

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[2px] w-12 bg-secondary" />
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase">Project Showcase</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase leading-tight">
              Forming the future skyline.
            </h3>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs md:text-right">
            {projects.length} landmark projects delivered across India — residential, commercial, institutional, and infrastructure.
          </p>
        </motion.div>

        {/* Featured top 3 */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {projects.slice(0, 3).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group cursor-default"
            >
              <div className="relative h-[300px] overflow-hidden bg-black mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-secondary/50 transition-colors pointer-events-none" />
                <span className={`absolute top-4 left-4 text-[10px] font-display font-bold uppercase tracking-widest px-2 py-1 border ${categoryColors[project.category]}`}>
                  {project.category}
                </span>
              </div>
              <h4 className="text-xl font-display font-bold text-foreground uppercase mb-1 group-hover:text-secondary transition-colors">{project.title}</h4>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">{project.location}</p>
            </motion.div>
          ))}
        </div>

        {/* Remaining 11 — compact grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.slice(3).map((project, index) => (
            <motion.div
              key={index + 3}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="group relative overflow-hidden border border-border hover:border-secondary/50 transition-colors duration-300 cursor-default"
            >
              <div className="relative h-36 overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className={`absolute top-2 left-2 text-[9px] font-display font-bold uppercase tracking-widest px-1.5 py-0.5 border ${categoryColors[project.category]}`}>
                  {project.category}
                </span>
              </div>
              <div className="p-4 bg-primary">
                <h4 className="text-sm font-display font-bold text-white uppercase leading-snug mb-1 group-hover:text-secondary transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
