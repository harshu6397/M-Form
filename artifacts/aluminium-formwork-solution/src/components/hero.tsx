import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="/attached_assets/generated_images/hero-bg.jpg"
          alt="Aluminium formwork construction site"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block border border-secondary/50 bg-secondary/10 px-4 py-1.5 mb-6 backdrop-blur-sm"
          >
            <span className="text-secondary font-display font-bold tracking-widest text-sm uppercase">
              Engineering-Grade Construction Solutions
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white uppercase leading-[1.1] mb-8"
          >
            Industrial Precision.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
              Structural Integrity.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 font-light"
          >
            We design, manufacture, and supply advanced aluminium formwork systems for large-scale residential and commercial concrete construction. Built for speed, engineered for durability.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center justify-center gap-3 bg-secondary text-secondary-foreground px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition-all duration-300"
            >
              Partner With Us
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="flex items-center justify-center px-8 py-4 font-display font-bold uppercase tracking-wider text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              View Projects
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Structural Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
      <div className="absolute bottom-12 right-12 z-20 hidden md:block opacity-50">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0H120V120H0V0Z" stroke="white" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M60 0V120" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M0 60H120" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="60" cy="60" r="40" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
}
