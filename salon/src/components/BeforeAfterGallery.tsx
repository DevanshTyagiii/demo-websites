import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const galleryItems = [
  { label: "Color Transformation", before: "hsl(270 20% 25%)", after: "hsl(42 40% 50%)" },
  { label: "Bridal Styling", before: "hsl(270 20% 20%)", after: "hsl(300 20% 45%)" },
  { label: "Skin Revival", before: "hsl(270 15% 22%)", after: "hsl(275 30% 50%)" },
  { label: "Luxury Cut", before: "hsl(270 20% 18%)", after: "hsl(42 50% 55%)" },
];

const BeforeAfterGallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [sliderPositions, setSliderPositions] = useState<number[]>(galleryItems.map(() => 50));

  const handleSlider = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPositions((prev) => prev.map((p, i) => (i === index ? Math.max(5, Math.min(95, x)) : p)));
  };

  return (
    <section id="gallery" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-deep-plum/30" />
      <div ref={ref} className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            Transformations
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light">
            The Aura Effect
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="relative aspect-[4/3] rounded-sm overflow-hidden cursor-col-resize group"
              onMouseMove={(e) => handleSlider(i, e)}
            >
              {/* After */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${item.after}, hsl(270 20% 15%))` }}
              >
                <span className="font-serif text-lg italic text-foreground/60">After</span>
              </div>
              {/* Before */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${item.before}, hsl(270 30% 8%))`,
                  clipPath: `inset(0 ${100 - sliderPositions[i]}% 0 0)`,
                }}
              >
                <span className="font-serif text-lg italic text-foreground/60">Before</span>
              </div>
              {/* Slider line */}
              <div
                className="absolute top-0 bottom-0 w-px bg-champagne/60"
                style={{ left: `${sliderPositions[i]}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-champagne/60 bg-background/50 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-champagne text-xs">⟷</span>
                </div>
              </div>
              {/* Label */}
              <div className="absolute bottom-4 left-4">
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/80">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;
