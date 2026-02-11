import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, Clock, MessageCircle, Check } from "lucide-react";

const timeSlots = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

const BookingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (selectedTime) setConfirmed(true);
  };

  return (
    <section id="booking" className="py-32 px-6">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-champagne mb-4">
            Reserve Your Experience
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-light">
            Book Your Visit
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card p-8 md:p-12 glow-border"
        >
          {!confirmed ? (
            <div className="space-y-10">
              {/* Date (mock) */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-champagne" strokeWidth={1} />
                  <span className="font-sans text-sm tracking-wider uppercase text-foreground">
                    Select Date
                  </span>
                </div>
                <div className="grid grid-cols-5 md:grid-cols-7 gap-2">
                  {Array.from({ length: 7 }).map((_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() + i + 1);
                    return (
                      <button
                        key={i}
                        className="p-3 rounded-sm border border-border/40 text-center hover:border-champagne/40 hover:bg-secondary/50 transition-all duration-300 group"
                      >
                        <span className="block font-sans text-[10px] text-muted-foreground uppercase">
                          {d.toLocaleDateString("en", { weekday: "short" })}
                        </span>
                        <span className="block font-serif text-lg text-foreground group-hover:text-champagne transition-colors">
                          {d.getDate()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="gold-divider" />

              {/* Time */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-champagne" strokeWidth={1} />
                  <span className="font-sans text-sm tracking-wider uppercase text-foreground">
                    Select Time
                  </span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`p-3 rounded-sm border text-center font-sans text-xs tracking-wider transition-all duration-300 ${selectedTime === t
                        ? "border-champagne/60 bg-champagne/10 text-champagne"
                        : "border-border/40 text-muted-foreground hover:border-champagne/30"
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleConfirm}
                  disabled={!selectedTime}
                  className="flex-1 px-8 py-4 bg-primary/90 text-primary-foreground font-sans text-xs tracking-[0.2em] uppercase rounded-sm glow-button hover:bg-primary transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Confirm Appointment
                </button>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-8 py-4 border border-border/40 text-foreground font-sans text-xs tracking-[0.2em] uppercase rounded-sm hover:border-foreground/30 transition-all duration-300"
                >
                  <MessageCircle size={16} />
                  WhatsApp Us
                </a>
              </div>
              <p className="font-sans text-[10px] text-muted-foreground mt-6 text-center italic opacity-70">
                (This is a demo website showing work from Devansh Digital Studio)
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-champagne/40 flex items-center justify-center">
                <Check className="w-8 h-8 text-champagne" />
              </div>
              <h3 className="font-serif text-3xl mb-3">Appointment Confirmed</h3>
              <p className="font-sans text-sm text-muted-foreground mb-2">
                No real reservation has been made.
              </p>
              <p className="font-sans text-xs text-muted-foreground">
                (This is a demo website showing work from Devansh Digital Studio)
              </p>
              <button
                onClick={() => { setConfirmed(false); setSelectedTime(null); }}
                className="mt-8 font-sans text-xs tracking-[0.2em] uppercase text-champagne hover:text-foreground transition-colors duration-300"
              >
                Book Another
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
