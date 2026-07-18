import { useEffect, useState } from "react";
import mformLogo from "@assets/generated_images/mform-logo-transparent.png";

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
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Clients", href: "#clients" },
    { name: "Leadership", href: "#leadership" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-1"
          : "bg-black/30 backdrop-blur-sm py-1"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo — transparent PNG works on both dark hero and scrolled bg */}
        <a href="#home" className="flex items-center z-50">
          <img
            src={mformLogo}
            alt="M-FORM Aluminium Formwork — Redefining Excellence"
            className={`h-12 w-auto object-contain transition-all duration-300 ${isScrolled ? "brightness-75" : "brightness-100"}`}
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium tracking-wide uppercase text-sm hover:text-secondary transition-colors ${
                isScrolled ? "text-foreground/80" : "text-white/90"
              }`}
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
          className={`md:hidden z-50 p-2 ${isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5 transition-all" style={{ transform: isMobileMenuOpen ? "rotate(45deg) translateY(8px)" : "none" }} />
          <span className="block w-6 h-0.5 bg-current mb-1.5 transition-all" style={{ opacity: isMobileMenuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 bg-current transition-all" style={{ transform: isMobileMenuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8">
          <img src={mformLogo} alt="M-FORM" className="h-16 w-auto object-contain mb-4 brightness-75" />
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
      )}
    </nav>
  );
}
