import FadeInSection from "./FadeInSection";
import latteArt from "@/assets/latte-art.jpg";
import pourOver from "@/assets/pour-over.jpg";
import cafeCorner from "@/assets/cafe-corner.jpg";

const brews = [
  {
    name: "The Espresso Standard",
    description: "Bold, rich, and unapologetically intense. Double-shot pulled to perfection.",
    price: "₹180",
    image: latteArt,
  },
  {
    name: "Single-Origin Pour Over",
    description: "Clean, bright, and full of character. Brewed slow for those who savor the moment.",
    price: "₹250",
    image: pourOver,
  },
  {
    name: "Seasonal Caramel Mocha",
    description: "Warm spiced caramel meets rich cocoa — our winter signature, crafted with love.",
    price: "₹280",
    image: cafeCorner,
  },
];

const BrewsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            Signature Brews
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            Our <span className="italic text-gradient-copper">Finest</span> Selection
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-16" />
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {brews.map((brew, i) => (
            <FadeInSection key={brew.name} delay={i * 150}>
              <div className="group relative bg-card rounded-sm overflow-hidden border border-border/30 hover:border-copper/30 transition-all duration-500">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={brew.image}
                    alt={brew.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-serif text-xl text-cream/90">{brew.name}</h3>
                    <span className="font-sans text-sm text-copper font-medium">{brew.price}</span>
                  </div>
                  <p className="font-sans text-sm text-latte/40 leading-relaxed">{brew.description}</p>
                </div>
              </div>
            </FadeInSection>
          ))}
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

export default BrewsSection;
