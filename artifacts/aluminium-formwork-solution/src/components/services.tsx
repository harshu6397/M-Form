import { motion } from "framer-motion";
import { HardHat, BookOpen, Cpu } from "lucide-react";
import siteImg1 from "@assets/generated_images/service-onsite-unbranded.jpg";
import siteImg2 from "@assets/generated_images/service-training-unbranded.jpg";
import siteImg3 from "@assets/generated_images/service-technical.jpg";

const services = [
  {
    icon: <HardHat size={28} />,
    number: "01",
    title: "On-Site Technical Assistance",
    image: siteImg1,
    imageAlt: "Aluminium formwork panels and prop supports installed on a construction slab",
    description:
      "Our site technicians are hands-on throughout your project lifecycle — guiding your team on component codes, receiving materials, and ensuring the safest, most efficient use of our equipment. From erection and casting to stripping and shifting, we work alongside you to achieve your desired casting cycle.",
  },
  {
    icon: <BookOpen size={28} />,
    number: "02",
    title: "Demonstration & Training",
    image: siteImg2,
    imageAlt: "Fully assembled aluminium formwork mock-up structure in a training facility",
    description:
      "We provide dedicated mock-up arrangements for a thorough, hands-on understanding of our system before work begins. Training is conducted at our demonstration facilities or directly at your site, giving every team member the knowledge and confidence to work safely with our equipment.",
  },
  {
    icon: <Cpu size={28} />,
    number: "03",
    title: "Technical Design & Planning",
    image: siteImg3,
    imageAlt: "Organised aluminium formwork panels in a production facility",
    description:
      "On receipt of your GFC drawings, our designers overlay structural and architectural drawings to prepare a precise Shell Plan — eliminating dimensional gaps and freezing all concrete features. Once approved, we proceed with detailed modular and formwork assembly drawings, ensuring complete accuracy before panels reach your site.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-14"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="h-[2px] w-10 bg-secondary" />
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">What We Offer</h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white uppercase leading-tight">
            End-to-end formwork services, built around your project.
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group bg-white/5 hover:bg-white/10 transition-colors duration-300 overflow-hidden"
            >
              {/* HD site photo */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="text-secondary">{service.icon}</div>
                  <span className="font-display font-bold text-3xl text-white/20 leading-none">{service.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="h-[2px] w-8 bg-secondary mb-5 group-hover:w-16 transition-all duration-500" />
                <h4 className="text-lg font-display font-bold text-white uppercase tracking-wide mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10"
        >
          {[
            { value: "14+", label: "Projects Delivered" },
            { value: "7+", label: "Reputed Clients" },
            { value: "100%", label: "Monolithic Capability" },
            { value: "2", label: "Facilities in Hyderabad" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-display font-bold text-secondary mb-1">{stat.value}</div>
              <div className="text-[11px] font-display uppercase tracking-widest text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
