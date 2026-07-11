import { HardHat } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-secondary text-secondary-foreground flex items-center justify-center">
                <HardHat size={24} />
              </div>
              <span className="font-display font-bold text-2xl tracking-wider uppercase text-white">
                ALU<span className="text-secondary">FORM</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Engineering-grade aluminium formwork solutions for the modern construction industry. Precision, speed, and structural integrity.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#leadership" className="hover:text-secondary transition-colors">Leadership</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white uppercase tracking-wider mb-6">Legal</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Product Warranty</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Safety Guidelines</a></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} AluForm Solution Inc. All rights reserved.
          </p>
          <div className="text-gray-500 text-sm flex gap-6">
            <span>Houston, TX</span>
            <span>Est. 2008</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
