import { motion } from "framer-motion";
import OliveDivider from "./OliveDivider";
import dish1 from "@/assets/dish-1.jpg";
import privateDining from "@/assets/private-dining.jpg";
import fireCooking from "@/assets/fire-cooking.jpg";
import interior1 from "@/assets/interior-1.jpg";

const experiences = [
  {
    title: "Seasonal Tasting",
    description: "A seven-course journey through the season's finest, paired with rare Mediterranean wines.",
    image: dish1,
    price: "From $185 pp",
  },
  {
    title: "Private Dining",
    description: "An intimate room for up to eight guests. Bespoke menus, personal sommelier, curated ambiance.",
    image: privateDining,
    price: "From $250 pp",
  },
  {
    title: "Chef's Table",
    description: "Four seats at the pass. Watch Chef Aldren craft each course over open flame, narrated in real-time.",
    image: fireCooking,
    price: "From $320 pp",
  },
  {
    title: "Event Bookings",
    description: "Celebrations, corporate gatherings, and milestones. Full restaurant buyouts available.",
    image: interior1,
    price: "Custom",
  },
];

const DiningExperiences = () => {
  return (
    <section id="experiences" className="olive-gradient-section bg-grain py-24 md:py-32 relative">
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
            Curated Moments
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            Dining Experiences
          </h2>
          <OliveDivider />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-sm cursor-pointer glow-brass"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="font-body text-xs tracking-[0.2em] uppercase text-primary/80 mb-2">
                  {exp.price}
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-2">
                  {exp.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiningExperiences;
