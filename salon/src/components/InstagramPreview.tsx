import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram } from "lucide-react";

const posts = [
  { bg: "hsl(275 30% 20%)" },
  { bg: "hsl(42 30% 25%)" },
  { bg: "hsl(300 15% 18%)" },
  { bg: "hsl(270 25% 22%)" },
  { bg: "hsl(42 40% 20%)" },
  { bg: "hsl(280 20% 16%)" },
];

const InstagramPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 px-6">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            @aurasalon
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light">
            Follow the Aura
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="aspect-square rounded-sm overflow-hidden relative group cursor-pointer"
              style={{ background: `linear-gradient(135deg, ${post.bg}, hsl(270 30% 8%))` }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-background/60 backdrop-blur-sm transition-all duration-500">
                <Instagram className="w-8 h-8 text-foreground" strokeWidth={1} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramPreview;
