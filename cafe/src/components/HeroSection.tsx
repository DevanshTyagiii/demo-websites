import heroBg from "@/assets/hero-coffee.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      {/* Steam particles */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="w-1 h-16 bg-cream/10 rounded-full blur-sm animate-steam" />
        <div className="w-0.5 h-12 bg-cream/8 rounded-full blur-sm animate-steam-delayed ml-4 -mt-8" />
        <div className="w-1.5 h-14 bg-cream/6 rounded-full blur-md animate-steam-slow -ml-3 -mt-6" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="font-sans text-xs md:text-sm tracking-[0.35em] uppercase text-copper/80 mb-6 animate-float">
          Est. 2019 — Artisan Coffee House
        </p>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight text-cream mb-6">
          Where Every Brew
          <br />
          <span className="italic text-gradient-copper">Tells a Story.</span>
        </h1>

        <p className="font-sans text-base md:text-lg text-latte/60 max-w-xl mx-auto mb-10 leading-relaxed">
          Artisan coffee. Slow mornings. Honest conversations.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="px-8 py-3.5 bg-copper/90 hover:bg-copper text-cream font-sans text-sm tracking-widest uppercase transition-all duration-300 rounded-sm hover:shadow-lg hover:shadow-copper/20"
          >
            Explore Menu
          </a>
          <a
            href="#location"
            className="px-8 py-3.5 border border-cream/20 text-cream/80 hover:border-copper/50 hover:text-copper font-sans text-sm tracking-widest uppercase transition-all duration-300 rounded-sm"
          >
            Visit Us Today
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest uppercase text-taupe/50 font-sans">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-copper/40 to-transparent" />
      </div>

      {/* Demo Disclaimer */}
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20">
        <p className="font-sans text-[10px] md:text-xs text-taupe/50 italic tracking-wide font-medium bg-background/20 backdrop-blur-sm px-2 py-1 rounded-sm border border-copper/10">
          (this is a demo website showing work of devansh digital studio)
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
