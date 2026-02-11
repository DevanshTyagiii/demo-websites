import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Sparkles, Scissors, Heart, Crown } from "lucide-react";

const categories = [
  {
    icon: Scissors,
    title: "Hair Artistry",
    description: "Precision cuts, color transformations & bespoke styling by master artisans.",
    services: ["Signature Cut & Style", "Balayage & Color", "Keratin Luxury Treatment"],
    startingAt: "₹3,500",
  },
  {
    icon: Sparkles,
    title: "Skin Rituals",
    description: "Advanced facials and skin therapies using world-class formulations.",
    services: ["HydraGlow Facial", "Anti-Aging Infusion", "Diamond Peel"],
    startingAt: "₹4,000",
  },
  {
    icon: Crown,
    title: "Bridal Luxe",
    description: "Complete bridal transformation with trials, day-of styling & entourage packages.",
    services: ["Bridal Masterclass", "Pre-Wedding Glow", "Entourage Package"],
    startingAt: "₹25,000",
  },
  {
    icon: Heart,
    title: "Luxury Rituals",
    description: "Signature multi-sensory experiences designed for total rejuvenation.",
    services: ["Aura Signature Ritual", "Aromatherapy Journey", "Gold Indulgence"],
    startingAt: "₹8,000",
  },
];

const SignatureServices = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 px-6">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            Curated For You
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light">
            Signature Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`glass-card p-8 md:p-10 transition-all duration-500 cursor-pointer group ${
                hovered === i ? "glow-border scale-[1.02]" : ""
              }`}
            >
              <cat.icon
                className="w-8 h-8 text-champagne mb-6 transition-transform duration-500 group-hover:scale-110"
                strokeWidth={1}
              />
              <h3 className="font-serif text-2xl md:text-3xl font-light mb-3">
                {cat.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground mb-6 leading-relaxed">
                {cat.description}
              </p>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  hovered === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="gold-divider mb-4" />
                <ul className="space-y-2 mb-4">
                  {cat.services.map((s) => (
                    <li
                      key={s}
                      className="font-sans text-xs text-muted-foreground tracking-wide flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-champagne" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="font-sans text-xs text-champagne tracking-wider">
                  Starting at {cat.startingAt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureServices;
