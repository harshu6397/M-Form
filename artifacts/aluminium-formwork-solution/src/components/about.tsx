import { motion } from "framer-motion";
import { Lightbulb, Sparkles, Users, Trophy } from "lucide-react";
import aboutTextureImage from "@assets/generated_images/about-texture-v2.jpg";

export function About() {
  const reasons = [
    {
      icon: <Lightbulb size={32} />,
      title: "Fresh Minds, Creative Solutions",
      description: "We bring innovative thinking and creative problem-solving to every formwork challenge, ensuring each project benefits from forward-looking engineering.",
    },
    {
      icon: <Sparkles size={32} />,
      title: "Innovation Always Welcome",
      description: "We embrace fresh perspectives and continuously evolve our approach, staying ahead of industry advancements to deliver cutting-edge solutions.",
    },
    {
      icon: <Users size={32} />,
      title: "Client-Centred Approach",
      description: "Your project goals drive everything we do. We partner closely with builders, developers, and government authorities to align our solutions with your vision.",
    },
    {
      icon: <Trophy size={32} />,
      title: "Excellence in Every Project",
      description: "We are committed to delivering our highest standards of quality, precision, and efficiency on every project — every single time.",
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
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase">Why Choose M-FORM</h2>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase leading-tight mb-8">
              India's fastest-growing aluminium formwork solution.
            </h3>
            
            <div className="space-y-6 text-muted-foreground text-lg mb-12">
              <p>
                M-FORM is the flagship aluminium formwork solution from a multidisciplinary organisation that has established enormous goodwill and achieved the fastest growth in the aluminium formwork sector among reputed builders, developers, and government authorities across India — backed by a proven track record of successful project deliveries.
              </p>
              <p>
                Our production unit in Annaram, Hyderabad, and our corporate office in Kukatpally, Hyderabad, are fully equipped to serve all project types — whether monolithic or vertically repetitive — enabling faster construction cycles and superior structural quality.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <div key={index} className="group">
                  <div className="text-secondary mb-4 group-hover:scale-110 transition-transform origin-left">
                    {reason.icon}
                  </div>
                  <h4 className="font-display font-bold text-foreground uppercase mb-2">{reason.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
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
              alt="Aluminium formwork panel texture"
              className="absolute inset-0 w-full h-full object-cover border-l-8 border-secondary grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
            
            <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 max-w-xs shadow-2xl">
              <div className="text-6xl font-display font-bold text-secondary mb-2">14+</div>
              <div className="font-display uppercase tracking-wider text-sm font-bold">Landmark Projects Delivered Across India</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
