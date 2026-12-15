import { Scale, Calculator, Users } from "lucide-react";
import pravinPortrait from "@/assets/team/pravin-karna.webp";
import anilPortrait from "@/assets/team/anil-jha-bhardwaj.webp";
import tridibPortrait from "@/assets/team/tridib-kalita.webp";
import jitenderPortrait from "@/assets/team/jitender-dass.webp";
import upasnaPortrait from "@/assets/team/upasna-raj.webp";
import ravinderPortrait from "@/assets/team/ravinder-kumar.webp";

// Leadership section, shown in this order.
export const directors = [
  { name: "Pravin Karna",      title: "Co-founder & Chairman",       initials: "PK", image: pravinPortrait },
  { name: "Anil Jha Bhardwaj", title: "Co-founder & COO",            initials: "AJ", image: anilPortrait },
  { name: "Tridib Kalita",     title: "Director Sales",              initials: "TK", image: tridibPortrait },
  { name: "Jitender Dass",     title: "Director",                    initials: "JD", image: jitenderPortrait },
  { name: "Upasna Raj",        title: "Head- Projects & Planning",   initials: "UR", image: upasnaPortrait },
  { name: "Ravinder Kumar",    title: "Head - Production Planning",  initials: "RK", image: ravinderPortrait },
];

// "Legal & Consultancy Team" box under the leadership photos.
export const consultancy = [
  {
    group: "Legal",
    icon: <Scale size={18} />,
    members: ["Advocate K.C. Dixit", "Advocate Ashok Chikara"],
  },
  {
    group: "Chartered Accountants",
    icon: <Calculator size={18} />,
    members: ["CA Supriya Sharma"],
  },
  {
    group: "Women Cell",
    icon: <Users size={18} />,
    members: ["Advocate Ranjna Dass"],
  },
];
