import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import OliveDivider from "./OliveDivider";

const LocationSection = () => {
  return (
    <section id="contact" className="olive-gradient-section bg-grain py-24 md:py-32 relative">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary/70 mb-4">
            Visit Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            Location & Hours
          </h2>
          <OliveDivider />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-sm overflow-hidden border border-border/50 aspect-[4/3]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2!2d-73.98!3d40.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzAwLjAiTiA3M8KwNTgnNDguMCJX!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "saturate(0.3) contrast(1.1) brightness(0.7)" }}
              allowFullScreen
              loading="lazy"
              title="Olive & Ember location"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <MapPin className="text-primary/60 mt-1 flex-shrink-0" size={18} />
              <div>
                <p className="font-display text-lg text-foreground">Address</p>
                <div className="space-y-1">
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    123 Demo Lane, Digital City<br />
                    New York, NY 10011
                  </p>
                  <p className="font-body text-xs text-muted-foreground/60 italic">
                    (this is a demo website showing work from devansh's digital studio)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="text-primary/60 mt-1 flex-shrink-0" size={18} />
              <div>
                <p className="font-display text-lg text-foreground">Hours</p>
                <div className="font-body text-sm text-muted-foreground mt-1 space-y-1">
                  <p>Tuesday — Thursday: 6:00 PM – 10:00 PM</p>
                  <p>Friday — Saturday: 5:30 PM – 11:00 PM</p>
                  <p>Sunday: 5:30 PM – 9:30 PM</p>
                  <p className="text-primary/60 italic">Closed Monday</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-primary/60 mt-1 flex-shrink-0" size={18} />
              <div>
                <p className="font-display text-lg text-foreground">Reservations</p>
                <div className="space-y-1">
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    +1 (212) 555-xx78
                  </p>
                  <p className="font-body text-xs text-muted-foreground/60 italic">
                    (this is a demo website showing work from devansh's digital studio)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="text-primary/60 mt-1 flex-shrink-0" size={18} />
              <div>
                <p className="font-display text-lg text-foreground">Email</p>
                <div className="space-y-1">
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    reservations@oliveandxxxember.com
                  </p>
                  <p className="font-body text-xs text-muted-foreground/60 italic">
                    (this is a demo website showing work from devansh's digital studio)
                  </p>
                </div>
              </div>
            </div>

            <div className="gold-line my-6" />

            <p className="font-cormorant text-base italic text-muted-foreground">
              For private dining inquiries and event bookings, please contact us directly.
              We recommend reservations at least two weeks in advance.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
