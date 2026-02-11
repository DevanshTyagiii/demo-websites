import { useState } from "react";
import FadeInSection from "./FadeInSection";

const tabs = ["Coffee", "Bites", "Seasonal", "Merchandise"] as const;

type Tab = typeof tabs[number];

const menuData: Record<Tab, { name: string; desc: string; price: string }[]> = {
  Coffee: [
    { name: "Espresso", desc: "Classic double-shot", price: "₹150" },
    { name: "Americano", desc: "Smooth & bold", price: "₹170" },
    { name: "Cappuccino", desc: "Velvety foam art", price: "₹200" },
    { name: "Flat White", desc: "Silky micro-foam", price: "₹220" },
    { name: "Pour Over", desc: "Single-origin hand brew", price: "₹250" },
    { name: "Cold Brew", desc: "18-hour steeped", price: "₹230" },
    { name: "Affogato", desc: "Espresso over gelato", price: "₹280" },
    { name: "Cortado", desc: "Equal parts espresso & milk", price: "₹190" },
  ],
  Bites: [
    { name: "Sourdough Toast", desc: "With artisan butter & jam", price: "₹180" },
    { name: "Avocado Bruschetta", desc: "On crusty ciabatta", price: "₹250" },
    { name: "Croissant", desc: "Flaky, buttery, fresh", price: "₹150" },
    { name: "Granola Bowl", desc: "With seasonal fruits", price: "₹220" },
    { name: "Grilled Panini", desc: "Mozzarella & basil", price: "₹280" },
    { name: "Banana Bread", desc: "House-baked with walnuts", price: "₹160" },
  ],
  Seasonal: [
    { name: "Spiced Caramel Latte", desc: "Winter warmth in a cup", price: "₹280" },
    { name: "Iced Rose Espresso", desc: "Floral summer special", price: "₹260" },
    { name: "Pumpkin Chai", desc: "Autumn spice blend", price: "₹240" },
    { name: "Matcha Coco", desc: "Ceremonial grade matcha", price: "₹300" },
  ],
  Merchandise: [
    { name: "Brew Room Ceramic Mug", desc: "Hand-glazed, 300ml", price: "₹650" },
    { name: "Canvas Tote", desc: "Organic cotton", price: "₹450" },
    { name: "Coffee Bean Set", desc: "3 single-origin packs", price: "₹1,200" },
    { name: "Pour Over Kit", desc: "V60 starter bundle", price: "₹2,500" },
  ],
};

const MenuSection = () => {
  const [activeTab, setActiveTab] = useState<Tab>("Coffee");

  return (
    <section id="menu" className="py-24 md:py-32 bg-gradient-mocha relative">
      <div className="max-w-5xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            The Menu
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            Curated for <span className="italic text-gradient-copper">You</span>
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-12" />
        </FadeInSection>

        <FadeInSection delay={200}>
          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-xs tracking-widest uppercase font-sans rounded-sm transition-all duration-300 ${activeTab === tab
                  ? "bg-copper/20 text-copper border border-copper/30"
                  : "text-taupe/60 border border-transparent hover:text-cream/70"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Items */}
          <div className="space-y-0">
            {menuData[activeTab].map((item, i) => (
              <div
                key={item.name}
                className="group flex items-end justify-between py-5 border-b border-border/20 hover:border-copper/20 transition-colors duration-300"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div>
                  <h4 className="font-serif text-lg text-cream/85 group-hover:text-cream transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-taupe/50 mt-1 font-sans">{item.desc}</p>
                </div>
                <span className="font-sans text-sm text-copper/80 font-medium whitespace-nowrap ml-4">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </FadeInSection>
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

export default MenuSection;
