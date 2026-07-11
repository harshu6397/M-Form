import { motion } from "framer-motion";

const clients = [
  { name: "Apex Builders Group", type: "Developer" },
  { name: "Ironclad Constructors", type: "General Contractor" },
  { name: "Meridian Towers Inc.", type: "Real Estate Developer" },
  { name: "Stellar Infrastructure", type: "Civil Engineering" },
  { name: "Vanguard Concrete", type: "Subcontractor" },
  { name: "Zenith Holdings", type: "Mass Housing Developer" },
  { name: "Tectonica Engineering", type: "Structural Engineering" },
  { name: "Pinnacle Developments", type: "Commercial Developer" },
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border p-6 flex flex-col items-center justify-center text-center h-32 hover:border-secondary transition-colors group cursor-default"
            >
              <div className="font-display font-bold text-foreground uppercase text-sm md:text-base group-hover:text-secondary transition-colors">
                {client.name}
              </div>
              <div className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">
                {client.type}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
