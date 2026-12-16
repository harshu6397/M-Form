"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Category, SiteContent } from "@/lib/content";

const categoryBadge: Record<Category, string> = {
  "Residential":        "bg-blue-600/90 text-blue-50",
  "Affordable Housing": "bg-sky-700/90 text-sky-50",
  "Commercial":         "bg-indigo-700/90 text-indigo-50",
  "Institutional":      "bg-blue-800/90 text-blue-50",
  "Infrastructure":     "bg-slate-700/90 text-slate-50",
  "Government Housing": "bg-cyan-800/90 text-cyan-50",
};

export function Projects({ featuredProjects, moreProjects }: Pick<SiteContent, "featuredProjects" | "moreProjects">) {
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
            {featuredProjects.length + moreProjects.length} landmark projects delivered across India — residential, commercial, institutional, and infrastructure.
          </p>
        </motion.div>

        {/* Five featured projects with broad photographs */}
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-10 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
              className="group cursor-default"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted mb-4">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: project.position ?? "center" }}
                />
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

        {/* Remaining projects retain their compact cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {moreProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="group overflow-hidden border border-border hover:border-secondary/40 transition-colors duration-300 cursor-default"
            >
              <div className="relative h-32 overflow-hidden bg-muted">
                <img
                  src={project.image.src}
                  width={project.image.width}
                  height={project.image.height}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: project.position ?? "center" }}
                  loading="lazy"
                  decoding="async"
                />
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
