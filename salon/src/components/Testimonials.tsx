import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Priya Malhotra",
    role: "Entrepreneur",
    text: "Aura isn't just a salon — it's a ritual. Every visit feels like stepping into another world. The attention to detail is unmatched.",
    rating: 5,
  },
  {
    name: "Ananya Kapoor",
    role: "Fashion Designer",
    text: "My bridal experience at Aura was nothing short of magical. They understood my vision before I could even articulate it.",
    rating: 5,
  },
  {
    name: "Meera Joshi",
    role: "Creative Director",
    text: "The level of sophistication here is rare. From the ambiance to the results — everything whispers luxury.",
    rating: 5,
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-32 px-6">
      <div ref={ref} className="container mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            Voices of Trust
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-16">
            Client Reflections
          </h2>
        </motion.div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-10 md:p-14 glow-border"
        >
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-champagne fill-champagne" />
            ))}
          </div>
          <p className="font-serif text-xl md:text-2xl font-light italic leading-relaxed mb-8 text-foreground/90">
            "{t.text}"
          </p>
          <div className="gold-divider mb-6 max-w-[100px] mx-auto" />
          <p className="font-sans text-sm tracking-[0.15em] uppercase text-foreground">
            {t.name}
          </p>
          <p className="font-sans text-xs text-muted-foreground mt-1">{t.role}</p>
        </motion.div>

        <div className="flex justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === active ? "bg-champagne w-6" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
