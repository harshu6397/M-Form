import { motion } from "framer-motion";
import { HardHat, BookOpen, Cpu } from "lucide-react";

const services = [
  {
    icon: <HardHat size={40} />,
    number: "01",
    title: "On-Site Technical Assistance",
    description:
      "Our site technicians are hands-on throughout your project lifecycle. They provide practical guidance on reading component codes from site drawings, assist in receiving and verifying items on arrival, and help your team identify the safest and most efficient use of our equipment. From erection and casting to stripping and shifting, our technicians work alongside your site team to achieve the desired casting cycle with precision.",
  },
  {
    icon: <BookOpen size={40} />,
    number: "02",
    title: "Demonstration & Training",
    description:
      "We provide dedicated mock-up arrangements that give your team a thorough, hands-on understanding of our formwork system before work begins on site. We also offer practical training in the safe and efficient use of our formwork solutions — conducted either at our demonstration facilities or directly at your project site — ensuring every team member has the knowledge and confidence to work safely with our equipment.",
  },
  {
    icon: <Cpu size={40} />,
    number: "03",
    title: "Technical Advancements",
    description:
      "Upon receipt of your Good-for-Construction (GFC) drawings, our design team overlays the structural and architectural drawings to prepare a precise Shell Plan. This process identifies and eliminates any dimensional discrepancies and freezes the concrete features of the structure. Once the Shell Plan is approved by your team, our designers proceed with the preparation of detailed modular and formwork assembly drawings — ensuring complete accuracy before a single panel reaches your site.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-secondary" />
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase">What We Offer</h2>
          </div>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase leading-tight">
            End-to-end formwork services, built around your project.
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-0 border border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group p-10 border-b lg:border-b-0 lg:border-r border-white/10 last:border-0 hover:bg-white/5 transition-colors duration-300"
            >
              {/* Number + Icon */}
              <div className="flex items-start justify-between mb-8">
                <div className="text-secondary">{service.icon}</div>
                <span className="font-display font-bold text-5xl text-white/10 group-hover:text-secondary/20 transition-colors leading-none">
                  {service.number}
                </span>
              </div>

              {/* Accent line */}
              <div className="h-[2px] w-10 bg-secondary mb-6 group-hover:w-20 transition-all duration-500" />

              <h4 className="text-xl font-display font-bold text-white uppercase tracking-wide mb-4">
                {service.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12"
        >
          {[
            { value: "14+", label: "Projects Delivered" },
            { value: "7+", label: "Reputed Clients" },
            { value: "100%", label: "Monolithic Capability" },
            { value: "2", label: "Facilities in Hyderabad" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-display font-bold text-secondary mb-1">{stat.value}</div>
              <div className="text-xs font-display uppercase tracking-widest text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
