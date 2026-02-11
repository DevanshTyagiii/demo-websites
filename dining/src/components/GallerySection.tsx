import { useState } from "react";
import { motion } from "framer-motion";
import OliveDivider from "./OliveDivider";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import interior1 from "@/assets/interior-1.jpg";
import wine from "@/assets/wine.jpg";
import fireCooking from "@/assets/fire-cooking.jpg";
import privateDining from "@/assets/private-dining.jpg";

const images = [
  { src: dish1, alt: "Ember-kissed dish", span: "row-span-2" },
  { src: interior1, alt: "Restaurant interior", span: "" },
  { src: wine, alt: "Wine service", span: "" },
  { src: fireCooking, alt: "Fire cooking", span: "row-span-2" },
  { src: dish2, alt: "Signature dessert", span: "" },
  { src: privateDining, alt: "Private dining room", span: "" },
];

const GallerySection = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" className="olive-gradient-section bg-grain py-24 md:py-32 relative">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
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
            Visual Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            A Glimpse Inside
          </h2>
          <OliveDivider />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`relative overflow-hidden rounded-sm cursor-pointer ${img.span}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover transition-transform duration-700 ${hovered === i ? "scale-110" : "scale-100"
                  }`}
              />
              <div
                className={`absolute inset-0 bg-background/40 transition-opacity duration-500 ${hovered === i ? "opacity-100" : "opacity-0"
                  }`}
              />
              <p
                className={`absolute bottom-4 left-4 font-cormorant text-sm text-foreground/90 transition-all duration-500 ${hovered === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
              >
                {img.alt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
