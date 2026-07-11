import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase mb-8">
              Let's build something solid.
            </h3>
            <p className="text-muted-foreground mb-12 text-lg">
              Ready to optimize your next concrete construction project? Contact our engineering team for technical consultations, product specifications, or project quotes.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted border border-border text-foreground">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground uppercase mb-1">Headquarters & Manufacturing</h4>
                  <p className="text-muted-foreground">1400 Industrial Parkway<br />Houston, TX 77015</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted border border-border text-foreground">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground uppercase mb-1">Phone</h4>
                  <p className="text-muted-foreground">+1 (800) 555-FORM</p>
                  <p className="text-muted-foreground">+1 (713) 555-0192 (Direct)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted border border-border text-foreground">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground uppercase mb-1">Email</h4>
                  <p className="text-muted-foreground">quotes@aluformsolution.com</p>
                  <p className="text-muted-foreground">engineering@aluformsolution.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border p-8 md:p-12 relative overflow-hidden"
          >
            {/* Industrial tape detail */}
            <div className="absolute top-0 left-0 w-full h-1 bg-secondary" />
            
            <h4 className="text-2xl font-display font-bold text-foreground uppercase mb-8">Request a Quote</h4>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-display font-bold text-foreground uppercase tracking-wider">Full Name</label>
                  <input
                    id="name"
                    required
                    className="w-full bg-background border border-border p-4 focus:outline-none focus:border-secondary transition-colors text-foreground"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-display font-bold text-foreground uppercase tracking-wider">Company</label>
                  <input
                    id="company"
                    required
                    className="w-full bg-background border border-border p-4 focus:outline-none focus:border-secondary transition-colors text-foreground"
                    placeholder="Acme Construction"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-display font-bold text-foreground uppercase tracking-wider">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full bg-background border border-border p-4 focus:outline-none focus:border-secondary transition-colors text-foreground"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-display font-bold text-foreground uppercase tracking-wider">Project Details</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-background border border-border p-4 focus:outline-none focus:border-secondary transition-colors text-foreground resize-none"
                  placeholder="Tell us about your structural requirements, project scale, and timeline..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitted}
                className="w-full bg-primary text-primary-foreground py-4 font-display font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitted ? "Message Sent" : "Submit Request"}
                {!isSubmitted && <Send size={18} />}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
