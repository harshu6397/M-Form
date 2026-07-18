import { motion } from "framer-motion";
import { Lightbulb, Sparkles, Users, Trophy } from "lucide-react";
import aboutTextureImage from "@assets/generated_images/about-texture-v2.jpg";

const reasons = [
  {
    icon: <Lightbulb size={24} />,
    title: "Fresh Minds, Creative Solutions",
    description: "Innovative thinking and creative problem-solving at every stage of your project.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Innovation Always Welcome",
    description: "We continuously evolve our approach, staying ahead of industry advancements.",
  },
  {
    icon: <Users size={24} />,
    title: "Client-Centred Approach",
    description: "Your goals drive everything — we align our solutions with your exact project vision.",
  },
  {
    icon: <Trophy size={24} />,
    title: "Excellence in Every Project",
    description: "Our highest standards of quality and precision, delivered on time, every time.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-background relative">
      <div className="container mx-auto px-6 md:px-12">

        {/* Top: two columns */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="h-[2px] w-10 bg-secondary" />
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">Why Choose M-FORM</h2>
            </div>

            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground uppercase leading-tight mb-6">
              India's fastest-growing aluminium formwork solution.
            </h3>

            <div className="space-y-4 text-muted-foreground mb-6">
              <p>
                M-FORM is the flagship aluminium formwork solution from a multidisciplinary organisation that has established enormous goodwill — and achieved the fastest growth in the sector — among reputed builders, developers, and government authorities across India, backed by a proven track record of successful deliveries.
              </p>
              <p className="text-sm border-l-2 border-secondary/40 pl-4">
                Established in 2019 with its headquarters in New Delhi, MFCC has evolved into a multidimensional organisation offering path-breaking solutions for the construction industry of India and its neighbouring countries.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-display font-bold uppercase tracking-wider">
              <span className="px-3 py-1.5 border border-secondary/40 text-secondary">Production Unit — Annaram, Hyderabad</span>
              <span className="px-3 py-1.5 border border-border text-muted-foreground">Corporate Office — Kukatpally, Hyderabad</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative h-[380px] w-full hidden lg:block"
          >
            <img
              src={aboutTextureImage}
              alt="Aluminium formwork panel texture"
              className="absolute inset-0 w-full h-full object-cover border-l-4 border-secondary"
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 shadow-2xl">
              <div className="text-5xl font-display font-bold text-secondary mb-1">14+</div>
              <div className="font-display uppercase tracking-wider text-xs font-bold">Landmark Projects Across India</div>
            </div>
          </motion.div>
        </div>

        {/* Bottom: 4 reasons full-width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-border pt-12"
        >
          {reasons.map((reason, index) => (
            <div key={index} className="group flex gap-4">
              <div className="text-secondary mt-0.5 shrink-0 group-hover:scale-110 transition-transform origin-top-left">
                {reason.icon}
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">{reason.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
