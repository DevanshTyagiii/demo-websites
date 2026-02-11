import { Calendar, Mic, Coffee, Heart } from "lucide-react";
import FadeInSection from "./FadeInSection";
import communityEvent from "@/assets/community-event.jpg";

const events = [
  {
    icon: Calendar,
    title: "Brew & Sketch Sundays",
    desc: "Bring your sketchbook. We bring the coffee. Every Sunday, 10 AM – 1 PM.",
  },
  {
    icon: Mic,
    title: "Open Mic Fridays",
    desc: "Poetry, music, stories — the stage is yours. Every last Friday of the month.",
  },
  {
    icon: Coffee,
    title: "Coffee Workshops",
    desc: "Learn pour-over, espresso basics, and latte art from our head barista.",
  },
  {
    icon: Heart,
    title: "Loyalty Program",
    desc: "Every 10th cup is on us. Plus early access to seasonal specials and merch drops.",
  },
];

const CommunitySection = () => {
  return (
    <section id="community" className="py-24 md:py-32 bg-gradient-mocha relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            Community
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            More Than <span className="italic text-gradient-copper">Coffee</span>
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-16" />
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeInSection delay={200}>
            <div className="space-y-6">
              {events.map((event, i) => (
                <div
                  key={event.title}
                  className="group flex gap-5 p-5 rounded-sm bg-background/30 border border-border/20 hover:border-copper/20 transition-all duration-300"
                >
                  <div className="shrink-0 w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center text-copper group-hover:bg-copper/20 transition-colors">
                    <event.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-cream/90 mb-1">{event.title}</h4>
                    <p className="font-sans text-sm text-taupe/50 leading-relaxed">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="relative">
              <img
                src={communityEvent}
                alt="Community coffee workshop"
                className="w-full aspect-square object-cover rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-sm" />
            </div>
          </FadeInSection>
        </div>
      </div>


      {/* Demo Disclaimer */}
      <div className="absolute bottom-4 right-4 z-20 opacity-50 hover:opacity-100 transition-opacity">
        <p className="font-sans text-[10px] text-taupe/30 italic tracking-wide">
          (this is a demo website showing work of devansh digital studio)
        </p>
      </div>
    </section >
  );
};

export default CommunitySection;
