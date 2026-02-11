import { motion } from "framer-motion";
import OliveDivider from "./OliveDivider";
import chefPortrait from "@/assets/chef-portrait.jpg";

const PhilosophySection = () => {
  return (
    <section id="philosophy" className="olive-gradient-section bg-grain py-24 md:py-32 relative">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary/70 mb-4">
            Our Philosophy
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            Rooted in the Earth
          </h2>
          <OliveDivider />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Chef Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="w-full aspect-[3/4] bg-muted/20 flex items-center justify-center border border-border/50">
              <span className="font-cormorant text-2xl text-muted-foreground italic">pic comes here</span>
            </div>
            <div className="absolute top-4 -right-12 rotate-90 origin-bottom-left">
              <p className="font-body text-[10px] text-muted-foreground/40 whitespace-nowrap">
                (this is a demo website showing work of devansh digital studio)
              </p>
            </div>
            {/* Quote overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-background/80 backdrop-blur-sm border border-border/50 rounded-sm">
              <p className="font-cormorant text-lg italic text-foreground/90 leading-relaxed">
                "Fire reveals the soul of every ingredient. Our role is to listen, not overpower."
              </p>
              <p className="font-body text-xs tracking-[0.15em] uppercase text-primary mt-3">
                — Chef Marcus Aldren
              </p>
            </div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="font-cormorant text-xl md:text-2xl text-foreground/90 leading-relaxed font-light">
              At Olive & Ember, we believe the finest cuisine begins where the earth meets flame.
              Our kitchen is guided by a deep reverence for seasonality, sourcing ingredients from
              Mediterranean groves, local farms, and the wild coast.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Chef Marcus Aldren trained under the masters of open-flame cooking across southern Europe —
              from the olive groves of Puglia to the volcanic soils of Santorini. Every dish at
              Olive & Ember is a testament to that journey: elemental, honest, and deeply flavorful.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Our seasonal tasting menus change with the rhythms of the land, ensuring every visit
              is a singular experience — a story told through fire, earth, and the finest produce
              nature has to offer.
            </p>
            <OliveDivider className="!justify-start" />
            <div className="flex items-center gap-6 pt-2">
              <div>
                <p className="font-display text-3xl text-primary">12</p>
                <p className="font-body text-xs tracking-wider uppercase text-muted-foreground">Years of Craft</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-display text-3xl text-primary">2</p>
                <p className="font-body text-xs tracking-wider uppercase text-muted-foreground">Michelin Stars</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="font-display text-3xl text-primary">28</p>
                <p className="font-body text-xs tracking-wider uppercase text-muted-foreground">Seats Only</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
