"use client";

import mformLogo from "@/assets/brand/logo.webp";
import ssLogo from "@/assets/brand/ss-logo.webp";
import type { SiteContent } from "@/lib/content";

export function Footer({ company }: Pick<SiteContent, "company">) {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10 pt-8 pb-4">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-8 mb-6">

          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="inline-block mb-5 bg-white/95 px-3 py-2">
              <img
                src={mformLogo.src}
            width={mformLogo.width}
            height={mformLogo.height}
                loading="lazy"
                decoding="async"
                alt="M-FORM Aluminium Formwork"
                className="h-[88px] w-auto object-contain"
              />
            </a>
            <p className="text-gray-400 max-w-sm text-sm mb-4">
              Precision-engineered aluminium formwork solutions for monolithic and repetitive construction projects across India. Redefining excellence, one structure at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="text-xs font-display uppercase tracking-wider text-gray-500 border border-white/10 px-3 py-1">
                Production Unit — Annaram, Hyderabad
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-5 text-sm">Quick Links</h4>
            <ul className="space-y-2.5 text-gray-400 text-sm">
              <li><a href="#about"      className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#services"   className="hover:text-secondary transition-colors">Services</a></li>
              <li><a href="#projects"   className="hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#clients"    className="hover:text-secondary transition-colors">Clients</a></li>
              <li><a href="#leadership" className="hover:text-secondary transition-colors">Leadership</a></li>
              <li><a href="#contact"    className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs flex items-center gap-1.5">
            <img src={ssLogo.src} alt="SS" width={14} height={14} className="w-3.5 h-3.5 rounded-full shrink-0" />
            All rights reserved &copy; MForm Technologies Pvt. Ltd.
          </p>
          <div className="text-gray-500 text-xs flex items-center gap-4">
            <span>{company.email}</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>{company.shortAddress}</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>Est. {company.established}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
