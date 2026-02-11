import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import brandStoryImg from "@/assets/brand-story.jpg";

const BrandStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-deep-plum/50" />
      <div ref={ref} className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={brandStoryImg}
                alt="Aura Salon artistry"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-champagne/20 rounded-sm -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-6">
              Our Philosophy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-8 leading-tight">
              Where Beauty
              <br />
              Becomes <span className="italic text-gradient-gold">Art</span>
            </h2>
            <div className="gold-divider mb-8" />
            <p className="font-sans text-sm text-muted-foreground leading-[1.8] mb-6">
              Born from a vision to redefine beauty, Aura Salon exists at the intersection
              of artistry and intimacy. Every detail — from the curated ambiance to the
              bespoke treatments — is designed to transcend the ordinary.
            </p>
            <p className="font-sans text-sm text-muted-foreground leading-[1.8]">
              Our founder envisioned a sanctuary where each client isn't just served,
              but celebrated. Here, beauty is personal, precise, and profoundly
              transformative.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
