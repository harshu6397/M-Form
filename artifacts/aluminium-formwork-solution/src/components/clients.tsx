import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

const clients = [
  { name: "L & T Construction", initials: "L&T" },
  { name: "Shapoorji Pallonji", initials: "SP" },
  { name: "Leighton India", initials: "LI" },
  { name: "CRC Builders, Noida", initials: "CRC" },
  { name: "CTC Projects Private Limited", initials: "CTC" },
  { name: "SRR Builders, Hyderabad", initials: "SRR" },
  { name: "Lloyeds Realty Developers Limited", initials: "LR" },
];

export function Clients() {
  return (
    <section id="clients" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Trusted By Leaders</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground uppercase">
            Building the foundation for industry giants.
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative bg-card border border-border p-6 pt-8 flex flex-col items-center justify-center text-center gap-4 hover:border-secondary hover:-translate-y-1 transition-all duration-300 group cursor-default"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary/0 group-hover:bg-secondary transition-colors duration-300" />

              <div className="w-14 h-14 flex items-center justify-center border border-border bg-muted/50 group-hover:border-secondary group-hover:bg-secondary/10 transition-colors">
                <span className="font-display font-bold text-sm text-muted-foreground group-hover:text-secondary transition-colors">
                  {client.initials}
                </span>
              </div>

              <div className="font-display font-bold text-foreground uppercase text-xs md:text-sm leading-snug group-hover:text-secondary transition-colors">
                {client.name}
              </div>

              <Building2 size={14} className="absolute bottom-3 right-3 text-muted-foreground/30 group-hover:text-secondary/40 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
