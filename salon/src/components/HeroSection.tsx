import { motion } from "framer-motion";
import heroImage from "@/assets/hero-salon.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Aura Salon luxury interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 animated-gradient-bg opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-sans text-xs tracking-[0.4em] uppercase text-champagne mb-8"
        >
          Appointment-Only Beauty Atelier
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-wide mb-6"
        >
          Refined Beauty.
          <br />
          <span className="italic text-gradient-gold">Elevated Aura.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sans text-sm md:text-base text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Where artistry meets exclusivity. A private sanctuary for those who demand
          nothing less than perfection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#booking"
            className="px-10 py-4 bg-primary/90 text-primary-foreground font-sans text-xs tracking-[0.2em] uppercase rounded-sm glow-button hover:bg-primary transition-all duration-500"
          >
            Book Private Appointment
          </a>
          <a
            href="#services"
            className="px-10 py-4 border border-foreground/20 text-foreground font-sans text-xs tracking-[0.2em] uppercase rounded-sm hover:border-foreground/40 transition-all duration-500"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
