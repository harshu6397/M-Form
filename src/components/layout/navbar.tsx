"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import mformLogo from "@/assets/brand/logo.webp";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About",      href: "#about" },
    { name: "Services",   href: "#services" },
    { name: "Projects",   href: "#projects" },
    { name: "Clients",    href: "#clients" },
    { name: "Leadership", href: "#leadership" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md"
          : "bg-white"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center z-50 bg-white py-1">
          <img
            src={mformLogo.src}
            width={mformLogo.width}
            height={mformLogo.height}
            fetchPriority="high"
            alt="M-FORM Aluminium Formwork"
            className="h-[80px] lg:h-[96px] w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-medium tracking-wide uppercase text-sm text-foreground/80 hover:text-secondary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-secondary text-secondary-foreground px-6 py-2.5 font-display font-bold uppercase tracking-wider hover:bg-secondary/90 transition-colors text-sm"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden z-50 inline-flex h-11 w-11 items-center justify-center text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {isMobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-88px)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="flex min-h-full flex-col items-center justify-center gap-6 px-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-display font-bold uppercase tracking-wider text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-secondary text-secondary-foreground px-8 py-4 text-xl font-display font-bold uppercase tracking-wider hover:bg-secondary/90 transition-colors mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
