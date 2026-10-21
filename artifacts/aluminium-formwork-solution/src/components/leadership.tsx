import { motion } from "framer-motion";
import { Scale, Calculator, Users } from "lucide-react";
import jitenderPortrait from "@assets/WhatsApp_Image_2026-09-26_at_7.12.20_PM_1790432252419.jpeg";
import pravinPortrait from "@assets/WhatsApp_Image_2026-09-23_at_7.37.00_PM_1790416501184.jpeg";
import anilPortrait from "@assets/WhatsApp_Image_2026-09-23_at_7.37.02_PM_(1)_1790416516158.jpeg";
import ravinderPortrait from "@assets/WhatsApp_Image_2026-09-23_at_7.37.00_PM_(1)_1790417010918.jpeg";
import upasnaPortrait from "@assets/upasna_raj_m-form_photo_1790782876716.jpeg";
import tridibPortrait from "@assets/kalita_ji_photo_1792546166395.jpg";

const directors = [
  { name: "Pravin Karna",      title: "Co-founder & Chairman",       initials: "PK", image: pravinPortrait },
  { name: "Anil Jha Bhardwaj", title: "Co-founder & COO",            initials: "AJ", image: anilPortrait },
  { name: "Tridib Kalita",     title: "Director Sales",              initials: "TK", image: tridibPortrait },
  { name: "Jitender Dass",     title: "Director",                    initials: "JD", image: jitenderPortrait },
  { name: "Upasna Raj",        title: "Head- Projects & Planning",   initials: "UR", image: upasnaPortrait },
  { name: "Ravinder Kumar",    title: "Head - Production Planning",  initials: "RK", image: ravinderPortrait },
];

const consultancy = [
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

export function Leadership() {
  return (
    <section id="leadership" className="py-20 bg-background">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[2px] w-10 bg-secondary" />
              <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">Leadership</h2>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground uppercase">
              The minds behind the metal.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm">
            A multidisciplinary leadership team combining construction expertise, financial acumen, and strategic vision.
          </p>
        </motion.div>

        {/* Leadership cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-12">
          {directors.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-muted aspect-[3/4] mb-4 flex items-center justify-center border border-border group-hover:border-secondary transition-colors relative overflow-hidden">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="text-6xl font-display font-bold text-foreground/10 group-hover:text-secondary/20 transition-colors select-none">
                    {member.initials}
                  </div>
                )}
                <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-muted-foreground/30" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-muted-foreground/30" />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </div>
              <h4 className="font-display font-bold text-foreground uppercase text-sm mb-0.5 leading-snug">{member.name}</h4>
              <p className="text-secondary font-medium text-xs uppercase tracking-wide">{member.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Legal & Consultancy panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-border bg-card p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-0.5 bg-secondary" />
          <h4 className="font-display font-bold text-foreground uppercase tracking-widest text-sm mb-6">
            Legal &amp; Consultancy Team
          </h4>
          <div className="grid sm:grid-cols-3 gap-8">
            {consultancy.map((group, index) => (
              <div key={index}>
                <div className="flex items-center gap-2 text-secondary mb-3">
                  {group.icon}
                  <span className="font-display font-bold uppercase tracking-wider text-xs">{group.group}</span>
                </div>
                <ul className="space-y-1.5">
                  {group.members.map((member, i) => (
                    <li key={i} className="text-muted-foreground text-sm flex items-center gap-2">
                      <span className="w-1 h-1 bg-secondary/60 rotate-45 inline-block shrink-0" />
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
