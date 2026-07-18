import mformLogo from "@assets/generated_images/mform-logo-real-transparent.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10 pt-8 pb-4">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-8 mb-6">

          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="inline-block mb-5">
              <img
                src={mformLogo}
                alt="M-FORM Aluminium Formwork"
                className="h-12 w-auto object-contain brightness-[.85]"
              />
            </a>
            <p className="text-gray-400 max-w-sm text-sm mb-4">
              Precision-engineered aluminium formwork solutions for monolithic and repetitive construction projects across India. Redefining excellence, one structure at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="text-xs font-display uppercase tracking-wider text-gray-500 border border-white/10 px-3 py-1">
                Production — Annaram, Hyderabad
              </span>
              <span className="text-xs font-display uppercase tracking-wider text-gray-500 border border-white/10 px-3 py-1">
                Office — Kukatpally, Hyderabad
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
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} M-FORM — MFCC Aluminium Formwork Solution. All rights reserved.
          </p>
          <div className="text-gray-500 text-xs flex items-center gap-4">
            <span>msales@mformindia.org</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>Annaram, Telangana, India</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>Est. 2019</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
