import { motion } from "framer-motion";

const team = [
  {
    name: "Marcus Reynolds",
    title: "Chief Executive Officer",
    bio: "Over 25 years of experience in structural engineering and mass housing development.",
    initials: "MR"
  },
  {
    name: "Sarah Jenkins, PE",
    title: "Head of Engineering",
    bio: "Specializes in high-rise structural dynamics and formwork safety systems.",
    initials: "SJ"
  },
  {
    name: "David Chen",
    title: "VP of Operations",
    bio: "Optimizes our global supply chain and manufacturing precision.",
    initials: "DC"
  },
  {
    name: "Elena Rostova",
    title: "Director of Technical Sales",
    bio: "Bridges the gap between engineering capabilities and client project requirements.",
    initials: "ER"
  }
];

export function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Leadership</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase">
              The minds behind the metal.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-md">
            Our leadership team combines decades of on-site construction experience with advanced mechanical engineering expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-muted aspect-square mb-6 flex items-center justify-center border border-border group-hover:border-secondary transition-colors relative overflow-hidden">
                {/* Placeholder for actual photo - using brutalist initials design */}
                <div className="text-7xl font-display font-bold text-foreground/10 group-hover:text-secondary/20 transition-colors">
                  {member.initials}
                </div>
                
                {/* Decorative structural lines */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-muted-foreground/30" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-muted-foreground/30" />
              </div>
              
              <h4 className="text-xl font-display font-bold text-foreground uppercase mb-1">{member.name}</h4>
              <p className="text-secondary font-medium text-sm uppercase tracking-wider mb-4">{member.title}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
