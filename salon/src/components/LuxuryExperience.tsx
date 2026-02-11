import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Gem, Lock, Leaf } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Private Consultations",
    description: "One-on-one sessions in a serene, private setting tailored to your unique needs.",
  },
  {
    icon: ShieldCheck,
    title: "Pristine Hygiene",
    description: "Hospital-grade sanitation protocols ensuring absolute safety and comfort.",
  },
  {
    icon: Gem,
    title: "Premium Products",
    description: "Exclusively sourced formulations from the world's finest beauty houses.",
  },
  {
    icon: Leaf,
    title: "Holistic Approach",
    description: "Treatments designed to nurture both outer beauty and inner well-being.",
  },
];

const LuxuryExperience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-deep-plum/40" />
      <div ref={ref} className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            The Aura Difference
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light">
            Why Choose <span className="italic text-gradient-gold">Aura</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="glass-card p-8 text-center group hover:glow-border transition-all duration-500"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-full border border-champagne/20 flex items-center justify-center group-hover:border-champagne/40 transition-colors duration-500">
                <f.icon className="w-6 h-6 text-champagne" strokeWidth={1} />
              </div>
              <h3 className="font-serif text-xl mb-3">{f.title}</h3>
              <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuxuryExperience;
