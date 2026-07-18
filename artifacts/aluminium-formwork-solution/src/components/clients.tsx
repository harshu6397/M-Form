import { motion } from "framer-motion";
import vcnrLogo from "@assets/vcnr_1784359894820.jpeg";
import smLogo from "@assets/sm_1784359894820.jpeg";
import tntLogo from "@assets/tnt_1784359894821.jpeg";
import svsLogo from "@assets/svs_1784359894821.jpeg";
import spcplLogo from "@assets/spcpl_1784359894821.jpeg";

const logoClients = [
  { name: "VCN Developers & Builders", logo: vcnrLogo, dark: false },
  { name: "Smart World", logo: smLogo, dark: false },
  { name: "T&T – Built on Values", logo: tntLogo, dark: true },
  { name: "SVS Projects India Pvt Ltd", logo: svsLogo, dark: true },
  { name: "Shapoorji Pallonji", logo: spcplLogo, dark: false },
];

const textClients = [
  "L&T Construction",
  "Leighton India",
  "CRC Builders, Noida",
  "CTC Projects Pvt Ltd",
  "SRR Builders, Hyderabad",
  "Lloyeds Realty Developers Ltd",
];

export function Clients() {
  const logoRow = [...logoClients, ...logoClients, ...logoClients];
  const textRow = [...textClients, ...textClients, ...textClients];

  return (
    <section id="clients" className="py-20 bg-primary border-y border-white/10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-10 bg-secondary" />
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">Trusted By Leaders</h2>
            <div className="h-[2px] w-10 bg-secondary" />
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white uppercase">
            Building India's skyline with industry leaders.
          </h3>
        </div>
      </div>

      {/* Logo marquee row */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-6 w-max"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {logoRow.map((client, index) => (
            <div
              key={index}
              className={`shrink-0 flex items-center justify-center px-5 py-3 w-44 h-24 ${
                client.dark ? "bg-gray-900 border border-white/10" : "bg-white"
              }`}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-14 max-w-full w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Text clients row — scrolling opposite direction */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-x-10 w-max"
          animate={{ x: ["-33.333%", "0%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        >
          {textRow.map((name, index) => (
            <div key={index} className="flex items-center gap-x-10 shrink-0">
              <span className="font-display font-bold uppercase tracking-wider text-base text-white/40 hover:text-secondary transition-colors whitespace-nowrap cursor-default">
                {name}
              </span>
              <span className="w-1.5 h-1.5 bg-secondary/50 rotate-45 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
