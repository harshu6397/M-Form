import { motion } from "framer-motion";
import { Ruler, Timer, ShieldCheck, Factory } from "lucide-react";
import aboutTextureImage from "@assets/generated_images/about-texture-v2.jpg";

export function About() {
  const features = [
    {
      icon: <Timer size={32} />,
      title: "Rapid Cycle Times",
      description: "Our monolithic pouring systems drastically reduce floor-to-floor cycle times, accelerating your project timeline.",
    },
    {
      icon: <Ruler size={32} />,
      title: "Dimensional Accuracy",
      description: "Precision-engineered panels guarantee exact structural dimensions, eliminating the need for extensive plastering.",
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "High Durability",
      description: "Constructed with structural-grade aluminium alloy, our panels withstand hundreds of reuses without deformation.",
    },
    {
      icon: <Factory size={32} />,
      title: "Complete Manufacturing",
      description: "End-to-end control from design and extrusion to final assembly, ensuring uncompromising quality control.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-secondary" />
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase">The ALUFORM Standard</h2>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase leading-tight mb-8">
              Engineered for the demands of modern construction.
            </h3>
            
            <div className="space-y-6 text-muted-foreground text-lg mb-12">
              <p>
                Since 2008, ALUFORM has redefined the standards of concrete construction. We don't just supply formwork; we deliver comprehensive structural solutions designed to optimize workflow, enhance safety, and drive down overall project costs.
              </p>
              <p>
                Our proprietary aluminium formwork systems allow for the simultaneous casting of walls, columns, slabs, and staircases. This monolithic approach creates structures of unparalleled strength while delivering a smooth, high-quality finish straight off the form.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="group">
                  <div className="text-secondary mb-4 group-hover:scale-110 transition-transform origin-left">
                    {feature.icon}
                  </div>
                  <h4 className="font-display font-bold text-foreground uppercase mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full hidden lg:block"
          >
            <img
              src={aboutTextureImage}
              alt="Raw concrete and aluminium texture"
              className="absolute inset-0 w-full h-full object-cover border-l-8 border-secondary grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Structural overlay grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
            
            <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 max-w-xs shadow-2xl">
              <div className="text-6xl font-display font-bold text-secondary mb-2">250+</div>
              <div className="font-display uppercase tracking-wider text-sm font-bold">Projects Delivered Worldwide</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
