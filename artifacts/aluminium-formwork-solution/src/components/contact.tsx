import { motion } from "framer-motion";
import { MapPin, Clock, Mail, Phone, Send, Building2, Factory } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request from ${form.name} — ${form.company}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nProject Details:\n${form.message}`
    );
    window.location.href = `mailto:msales@mformindia.org?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[2px] w-10 bg-secondary" />
            <h2 className="text-secondary font-display font-bold tracking-widest uppercase text-sm">Contact Us</h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground uppercase">
            Let's build something solid.
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Production Unit */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-muted border border-border text-secondary shrink-0">
                <Factory size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Production Unit</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Survey No. 252/E, Khata No. 181, Industrial Plot<br />
                  Annaram Village, Gummadidala Mandal<br />
                  Sangareddy District, Telangana — 500 043
                </p>
              </div>
            </div>

            {/* Corporate Office */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-muted border border-border text-secondary shrink-0">
                <Building2 size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Corporate Office</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  406, 4th Floor, Sri Sai Niketan Apartments<br />
                  A.S. Raju Nagar, Near KPHB Metro Station<br />
                  Kukatpally, Hyderabad, Telangana — 500 072
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-muted border border-border text-secondary shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Phone</h4>
                <a href="tel:+918384086161" className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                  +91 83840 86161
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-muted border border-border text-secondary shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Email</h4>
                <a href="mailto:msales@mformindia.org" className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                  msales@mformindia.org
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-muted border border-border text-secondary shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Working Hours</h4>
                <p className="text-muted-foreground text-sm">Monday – Saturday: 9:00 AM – 6:00 PM</p>
                <p className="text-secondary text-xs font-display font-bold uppercase tracking-wider mt-1">24 / 7 Support Available</p>
              </div>
            </div>

            {/* Map embed */}
            <div className="border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-muted border-b border-border">
                <MapPin size={14} className="text-secondary" />
                <span className="text-xs font-display font-bold uppercase tracking-wider text-muted-foreground">Corporate Office — Kukatpally, Hyderabad</span>
              </div>
              <iframe
                title="M-FORM Corporate Office"
                src="https://maps.google.com/maps?q=AS+Raju+Nagar+KPHB+Metro+Kukatpally+Hyderabad+Telangana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-card border border-border p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-secondary" />

            <h4 className="text-xl font-display font-bold text-foreground uppercase mb-2">Request a Quote</h4>
            <p className="text-muted-foreground text-xs mb-6">
              Submitting will open your email client addressed to{" "}
              <span className="text-secondary">msales@mformindia.org</span> with your details pre-filled.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-display font-bold text-foreground uppercase tracking-wider">Full Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="company" className="text-xs font-display font-bold text-foreground uppercase tracking-wider">Company</label>
                  <input
                    id="company"
                    required
                    value={form.company}
                    onChange={handleChange}
                    className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground text-sm"
                    placeholder="Your company"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-display font-bold text-foreground uppercase tracking-wider">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground text-sm"
                  placeholder="you@company.com"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-xs font-display font-bold text-foreground uppercase tracking-wider">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground text-sm"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-display font-bold text-foreground uppercase tracking-wider">Project Details</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground resize-none text-sm"
                  placeholder="Tell us about your project — type, scale, location, and timeline..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className="w-full bg-primary text-primary-foreground py-4 font-display font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 text-sm"
              >
                {isSubmitted ? "Opening email client ✓" : <>Submit Request <Send size={16} /></>}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
