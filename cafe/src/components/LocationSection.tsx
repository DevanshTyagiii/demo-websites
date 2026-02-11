import { MapPin, Clock, Phone, Mail } from "lucide-react";
import FadeInSection from "./FadeInSection";

const LocationSection = () => {
  return (
    <section id="location" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            Visit Us
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            Find Your <span className="italic text-gradient-copper">Corner</span>
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-16" />
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeInSection delay={200}>
            <div className="aspect-[4/3] rounded-sm overflow-hidden bg-muted flex items-center justify-center bg-secondary/20 border border-copper/10">
              <div className="text-center p-6">
                <MapPin size={32} className="text-copper/40 mx-auto mb-3" />
                <p className="font-serif text-xl text-copper/40 italic mb-2">Demo Map Location</p>
                <p className="font-sans text-xs tracking-widest uppercase text-taupe/40">
                  (Map functionality disabled for demo)
                </p>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="flex flex-col justify-center space-y-8">
              <div className="flex gap-4 items-start">
                <MapPin size={20} className="text-copper shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-cream/90 mb-1">Address</h4>
                  <p className="font-sans text-sm text-taupe/60 leading-relaxed">
                    123, Creative Block, Digital Lane<br />
                    Demo City, Internet — 000000
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Clock size={20} className="text-copper shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-cream/90 mb-1">Hours</h4>
                  <div className="font-sans text-sm text-taupe/60 space-y-1">
                    <p>Mon – Fri: 7:30 AM – 10:00 PM</p>
                    <p>Sat – Sun: 8:00 AM – 11:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone size={20} className="text-copper shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-cream/90 mb-1">Phone</h4>
                  <p className="font-sans text-sm text-taupe/60">+91 98765 43xxx</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail size={20} className="text-copper shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-cream/90 mb-1">Email</h4>
                  <p className="font-sans text-sm text-taupe/60">hello@thebrewroom.xxx</p>
                  <p className="font-sans text-xs text-taupe/50 italic mt-2 font-medium">
                    (this is a demo website showing work from devansh digital studio)
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit px-8 py-3 bg-copper/90 hover:bg-copper text-cream font-sans text-sm tracking-widest uppercase transition-all duration-300 rounded-sm mt-4"
              >
                Get Directions
              </a>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
