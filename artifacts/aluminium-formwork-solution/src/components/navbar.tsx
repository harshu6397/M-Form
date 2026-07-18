import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Menu, X, HardHat } from "lucide-react";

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
          ? "bg-background/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-3"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 z-50">
          <div className={`p-1.5 bg-secondary text-secondary-foreground flex items-center justify-center transition-colors`}>
            <HardHat size={20} />
          </div>
          <span className={`font-display font-bold text-xl md:text-2xl tracking-wider uppercase ${isScrolled ? 'text-foreground' : 'text-white'}`}>
            ALU<span className="text-secondary">FORM</span>
          </span>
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
            className="bg-secondary text-secondary-foreground px-6 py-3 font-display font-bold uppercase tracking-wider hover:bg-secondary/90 transition-colors"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className={`md:hidden z-50 ${isScrolled || isMobileMenuOpen ? 'text-foreground' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8">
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
