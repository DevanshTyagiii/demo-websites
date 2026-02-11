import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Olive & Ember dining atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />
      </div>

      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-ember/10 rounded-full blur-[120px] animate-glow-pulse" />

      {/* Content */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:block rotate-180" style={{ writingMode: 'vertical-rl' }}>
        <p className="font-body text-xs text-muted-foreground/60 tracking-wider">
          (this is a demo website showing work of devansh digital studio)
        </p>
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary/80 mb-6">
            A Mediterranean Fine Dining Experience
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-6">
            Where Earth{" "}
            <span className="italic text-gradient-gold">Meets</span>{" "}
            Ember<span className="text-primary">.</span>
          </h1>
          <p className="font-cormorant text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Seasonal tasting menus crafted with fire and finesse.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#reservation">Reserve a Table</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#menu">View Seasonal Menu</a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
