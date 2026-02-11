import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OliveDivider from "./OliveDivider";

type MenuCategory = "tasting" | "à la carte" | "wine";

const menuData: Record<MenuCategory, { name: string; description: string; detail?: string; price: string }[]> = {
  tasting: [
    { name: "Ember-Kissed Octopus", description: "Charred tentacle, smoked paprika aioli, crispy capers, lemon oil", detail: "Paired with Assyrtiko, Santorini 2022", price: "38" },
    { name: "Wild Mushroom Velouté", description: "Foraged porcini, truffle cream, olive oil crouton, chive", detail: "Paired with Viognier, Rhône Valley 2021", price: "28" },
    { name: "Fire-Roasted Branzino", description: "Whole Mediterranean sea bass, herb crust, saffron beurre blanc", detail: "Paired with Vermentino, Sardinia 2023", price: "62" },
    { name: "Lamb Loin over Embers", description: "Herb-crusted lamb, pomegranate jus, roasted root vegetables", detail: "Paired with Nero d'Avola, Sicily 2020", price: "58" },
    { name: "Olive Oil Panna Cotta", description: "Arbequina olive oil, honeycomb, pistachio crumble, citrus zest", detail: "Paired with Moscato d'Asti, Piedmont 2023", price: "24" },
  ],
  "à la carte": [
    { name: "Burrata & Heirloom Tomato", description: "Aged balsamic, basil oil, sea salt flakes", price: "26" },
    { name: "Charcoal-Grilled Prawns", description: "Garlic butter, chili, fresh herbs, grilled lemon", price: "34" },
    { name: "Wagyu Beef Tartare", description: "Quail egg, shallots, cornichons, rye crisp", price: "42" },
    { name: "Wood-Fired Duck Breast", description: "Cherry reduction, roasted fennel, duck fat potatoes", price: "52" },
    { name: "Dark Chocolate & Ember", description: "Smoked chocolate ganache, gold leaf, salted caramel", price: "22" },
  ],
  wine: [
    { name: "Assyrtiko 2022", description: "Estate Argyros, Santorini — Mineral, citrus, volcanic terroir", price: "18 / glass" },
    { name: "Nero d'Avola 2020", description: "Planeta, Sicily — Dark fruit, spice, elegant tannins", price: "16 / glass" },
    { name: "Châteauneuf-du-Pape 2019", description: "Domaine de la Solitude — Rich, garrigue, pepper", price: "28 / glass" },
    { name: "Barolo Riserva 2018", description: "Giacomo Conterno — Tar, roses, exceptional depth", price: "45 / glass" },
    { name: "Champagne Rosé NV", description: "Laurent-Perrier — Strawberry, brioche, fine bubbles", price: "24 / glass" },
  ],
};

const tabs: { key: MenuCategory; label: string }[] = [
  { key: "tasting", label: "Tasting Menu" },
  { key: "à la carte", label: "À La Carte" },
  { key: "wine", label: "Wine Pairings" },
];

const SeasonalMenu = () => {
  const [active, setActive] = useState<MenuCategory>("tasting");

  return (
    <section id="menu" className="py-24 md:py-32 relative bg-grain">
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 relative"
        >
          <div className="absolute top-0 right-0 hidden lg:block translate-x-32 rotate-90 origin-left">
            <p className="font-body text-[10px] text-muted-foreground/40 whitespace-nowrap">
              (this is a demo website showing work of devansh digital studio)
            </p>
          </div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary/70 mb-4">
            Seasonal Selection
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            The Menu
          </h2>
          <p className="font-cormorant text-lg text-muted-foreground font-light">
            Winter 2026 — A celebration of earth and fire
          </p>
          <OliveDivider />
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`font-body text-xs tracking-[0.15em] uppercase px-5 py-2.5 rounded-sm transition-all duration-300 ${active === tab.key
                  ? "bg-primary/15 text-primary border border-primary/40"
                  : "text-muted-foreground hover:text-foreground border border-transparent"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="space-y-0"
          >
            {menuData[active].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group border-b border-border/40 py-6 flex justify-between items-start gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-muted-foreground mt-1.5">
                    {item.description}
                  </p>
                  {item.detail && (
                    <p className="font-cormorant text-sm italic text-primary/60 mt-1">
                      {item.detail}
                    </p>
                  )}
                </div>
                <span className="font-cormorant text-xl text-primary/80 whitespace-nowrap">
                  {item.price.includes("/") ? item.price : `$${item.price}`}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-12">
          <p className="font-cormorant text-sm italic text-muted-foreground">
            Our menu evolves with the seasons. Please inform us of any allergies or dietary needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SeasonalMenu;
