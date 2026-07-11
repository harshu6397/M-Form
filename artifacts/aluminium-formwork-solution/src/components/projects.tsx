import { motion } from "framer-motion";
import project2Image from "@assets/generated_images/project-2.jpg";
import project3Image from "@assets/generated_images/project-3.jpg";
import project1Image from "@assets/generated_images/project-1.jpg";

const projects = [
  {
    title: "YIIRS Hostel, Khammam",
    stats: "SRR Projects Pvt Ltd | Aluminium Formwork Systems",
    image: project2Image,
  },
  {
    title: "Lloyeds, Bangalore",
    stats: "Residential Development | Aluminium Formwork Systems",
    image: project3Image,
  },
  {
    title: "APTIDCO, Vijayawada",
    stats: "Government Housing Project | Aluminium Formwork Systems",
    image: project1Image,
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Project Showcase</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
            Forming the future skyline.
          </h3>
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
