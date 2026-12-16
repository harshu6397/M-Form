"use client";

import { motion } from "framer-motion";
import { Clock, Mail, Phone, Send, Factory } from "lucide-react";
import { Fragment, useState } from "react";
import type { SiteContent } from "@/lib/content";
import { submitEnquiry } from "@/app/(frontend)/actions";

export function Contact({ company }: Pick<SiteContent, "company">) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const emptyForm = { name: "", company: "", email: "", phone: "", message: "", website: "" };
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  // Saves the request to Enquiries in the admin panel.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const result = await submitEnquiry(form);
    if (result.ok) {
      setStatus("sent");
      setForm(emptyForm);
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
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
                <h4 className="font-display font-bold text-foreground uppercase text-sm mb-1">Address :</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {company.addressLines.map((line, i) => (
                    <Fragment key={line}>
                      {line}
                      {i < company.addressLines.length - 1 && <br />}
                    </Fragment>
                  ))}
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
                <a href={`tel:${company.phone.tel}`} className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                  {company.phone.display}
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
                <a href={`mailto:${company.email}`} className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                  {company.email}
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
                <p className="text-muted-foreground text-sm">{company.workingHours}</p>
              </div>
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
              Your request goes straight to our sales team. Prefer email? Write to{" "}
              <span className="text-secondary">{company.email}</span>.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Spam trap: hidden from people, bots fill it in */}
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
                className="hidden"
                aria-hidden="true"
              />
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
                disabled={status === "sending" || status === "sent"}
                className="w-full bg-primary text-primary-foreground py-4 font-display font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 text-sm"
              >
                {status === "sending" ? "Sending…" : status === "sent" ? "Request sent ✓" : <>Submit Request <Send size={16} /></>}
              </button>
              {status === "sent" && (
                <p className="text-sm text-foreground" role="status">Thank you — we&apos;ve received your request and will get back to you soon.</p>
              )}
              {status === "error" && (
                <p className="text-sm text-destructive" role="alert">{errorMessage}</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
