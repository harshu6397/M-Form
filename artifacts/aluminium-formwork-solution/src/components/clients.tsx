import { motion } from "framer-motion";

const clients = [
  "L & T Construction",
  "Shapoorji Pallonji",
  "Leighton India",
  "CRC Builders, Noida",
  "CTC Projects Private Limited",
  "SRR Builders, Hyderabad",
  "Lloyeds Realty Developers Limited",
];

export function Clients() {
  const marqueeItems = [...clients, ...clients];

  return (
    <section id="clients" className="py-24 bg-primary border-y border-white/10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Trusted By Leaders</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white uppercase">
            Building the foundation for industry giants.
          </h3>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-x-12 md:gap-x-20 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {marqueeItems.map((name, index) => (
            <div key={index} className="flex items-center gap-x-12 md:gap-x-20 shrink-0">
              <span className="font-display font-bold uppercase tracking-wider text-xl md:text-2xl text-white/50 hover:text-secondary transition-colors whitespace-nowrap cursor-default">
                {name}
              </span>
              <span className="w-2 h-2 bg-secondary/60 rotate-45 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
