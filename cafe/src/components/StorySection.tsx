import FadeInSection from "./FadeInSection";
import cafeInterior from "@/assets/cafe-interior.jpg";

const StorySection = () => {
  return (
    <section id="story" className="relative py-24 md:py-32 bg-gradient-mocha overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")" }} />

      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            Crafted with <span className="italic text-gradient-copper">Purpose</span>
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-16" />
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeInSection delay={200}>
            <div className="relative w-full aspect-[4/5] rounded-sm bg-secondary/30 border border-copper/10 flex items-center justify-center p-6">
              <div className="text-center">
                <p className="font-serif text-2xl text-copper/40 italic mb-2">Chef/Founder</p>
                <p className="font-sans text-sm tracking-widest uppercase text-taupe/40">
                  Pic comes here
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-sm pointer-events-none" />
            </div>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl text-cream/90 leading-snug">
                Born from a love of slow mornings and great coffee.
              </h3>
              <p className="font-sans text-latte/50 leading-relaxed">
                The Brew Room was founded in 2019 by two friends who believed that coffee deserves more than a rushed takeaway cup. We wanted to create a space where every cup is crafted with intention — where the aroma, the warmth, and the company matter as much as the brew itself.
              </p>
              <p className="font-sans text-latte/50 leading-relaxed">
                Our beans are sourced from single-origin farms across Ethiopia, Colombia, and Guatemala. Every batch is small-lot roasted to bring out the nuanced flavours unique to its terroir. From seed to cup, we honour the craft.
              </p>
              <div className="pt-4 grid grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-2xl text-copper">6+</p>
                  <p className="text-xs tracking-widest uppercase text-taupe/60 mt-1">Years Brewing</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-copper">12</p>
                  <p className="text-xs tracking-widest uppercase text-taupe/60 mt-1">Origin Farms</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-copper">50K+</p>
                  <p className="text-xs tracking-widest uppercase text-taupe/60 mt-1">Cups Served</p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>


      {/* Demo Disclaimer */}
      <div className="absolute bottom-4 right-4 z-20 opacity-50 hover:opacity-100 transition-opacity">
        <p className="font-sans text-[10px] text-taupe/30 italic tracking-wide">
          (this is a demo website showing work of devansh digital studio)
        </p>
      </div>
    </section >
  );
};

export default StorySection;
