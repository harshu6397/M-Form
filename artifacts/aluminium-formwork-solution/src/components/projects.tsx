import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import project2Image from "@assets/generated_images/project-2.jpg";
import project3Image from "@assets/generated_images/project-3.jpg";
import project1Image from "@assets/generated_images/project-1.jpg";

const projects = [
  {
    title: "Skyline Residential Towers",
    location: "Chicago, IL",
    stats: "45 Stories | 12-Day Floor Cycle",
    image: project2Image,
  },
  {
    title: "Nova Commercial Hub",
    location: "Austin, TX",
    stats: "1.2M Sq Ft | Exposed Concrete Finish",
    image: project3Image,
  },
  {
    title: "Apex High-Density Housing",
    location: "Miami, FL",
    stats: "8 Towers | Monolithic Pouring",
    image: project1Image,
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Project Showcase</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
              Forming the future skyline.
            </h3>
          </div>
          <button className="flex items-center gap-2 text-white hover:text-secondary transition-colors uppercase font-display font-bold tracking-wider text-sm">
            View All Projects <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] mb-6 overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-secondary/50 transition-colors pointer-events-none" />
                
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10">
                  <span className="text-xs font-display text-white uppercase tracking-wider">{project.location}</span>
                </div>
              </div>
              
              <h4 className="text-2xl font-display font-bold text-white uppercase mb-2 group-hover:text-secondary transition-colors">{project.title}</h4>
              <p className="text-gray-400 font-medium text-sm uppercase tracking-wider">{project.stats}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
