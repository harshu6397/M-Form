import vcnLogo from "@/assets/clients/vcn-developers.webp";
import smartWorldLogo from "@/assets/clients/smart-world.webp";
import tntLogo from "@/assets/clients/tnt.webp";
import svsLogo from "@/assets/clients/svs-projects.webp";
import shapoorjiLogo from "@/assets/clients/shapoorji-pallonji.webp";

// Clients shown with a logo. `dark: true` puts the logo on a dark tile.
export const logoClients = [
  { name: "VCN Developers & Builders", logo: vcnLogo.src, dark: false },
  { name: "Smart World", logo: smartWorldLogo.src, dark: false },
  { name: "T&T – Built on Values", logo: tntLogo.src, dark: true },
  { name: "SVS Projects India Pvt Ltd", logo: svsLogo.src, dark: true },
  { name: "Shapoorji Pallonji", logo: shapoorjiLogo.src, dark: false },
];

// Clients shown as text only (no logo file yet).
export const textClients = [
  "L&T Construction",
  "Leighton India",
  "CRC Builders, Noida",
  "CTC Projects Pvt Ltd",
  "SRR Builders, Hyderabad",
  "Lloyeds Realty Developers Ltd",
];
