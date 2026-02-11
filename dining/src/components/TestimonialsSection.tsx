import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import OliveDivider from "./OliveDivider";

const testimonials = [
  {
    quote: "An extraordinary evening from start to finish. The fire-roasted branzino alone was worth the journey across the Atlantic.",
    author: "Elena Marchetti",
    role: "Food Critic, La Cucina Italiana",
  },
  {
    quote: "Olive & Ember redefined what I thought fine dining could be. Intimate, soulful, and impossibly delicious.",
    author: "James Thornton",
    role: "Editor, The World's Best Restaurants",
  },
  {
    quote: "Every course told a story. The chef's table experience was nothing short of theatrical brilliance paired with impeccable flavors.",
    author: "Sophia Laurent",
    role: "Michelin Guide Inspector",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 relative bg-grain">
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute top-0 right-0 hidden lg:block translate-x-32 rotate-90 origin-left">
            <p className="font-body text-[10px] text-muted-foreground/40 whitespace-nowrap">
              (this is a demo website showing work of devansh digital studio)
            </p>
          </div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary/70 mb-4">
            Praise
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            Words from Our Guests
          </h2>
          <OliveDivider />
        </motion.div>

        <div className="mt-12 relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <p className="font-cormorant text-2xl md:text-3xl italic text-foreground/90 leading-relaxed font-light">
                "{testimonials[current].quote}"
              </p>
              <div>
                <p className="font-body text-sm tracking-wider uppercase text-primary">
                  {testimonials[current].author}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-1">
                  {testimonials[current].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`w-8 h-0.5 rounded-full transition-colors duration-300 ${i === current ? "bg-primary" : "bg-border"
                  }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
