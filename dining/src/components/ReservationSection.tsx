import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Minus, Plus, Check } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import OliveDivider from "./OliveDivider";

const timeSlots = ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"];

const ReservationSection = () => {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>();
  const [guests, setGuests] = useState(2);
  const [confirmed, setConfirmed] = useState(false);

  const handleReserve = () => {
    if (date && time) setConfirmed(true);
  };

  return (
    <section id="reservation" className="py-24 md:py-32 relative bg-grain">
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-12">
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
            Secure Your Evening
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium mb-4">
            Reserve a Table
          </h2>
          <OliveDivider />
        </motion.div>

        {confirmed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center mx-auto">
              <Check className="text-primary" size={28} />
            </div>
            <h3 className="font-display text-3xl">Request Received</h3>
            <p className="font-cormorant text-lg text-muted-foreground">
              This is a demo website showing work from devansh's digital studio.
            </p>
            <p className="font-body text-sm text-muted-foreground">
              No actual reservation has been made.
            </p>
            <Button variant="heroOutline" onClick={() => setConfirmed(false)}>
              Make Another Reservation
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Date */}
            <div>
              <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3 block">
                Select Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-cormorant text-lg h-14",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-3 h-4 w-4 text-primary/60" />
                    {date ? format(date, "EEEE, MMMM d, yyyy") : "Choose your evening"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-border" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time */}
            <div>
              <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3 block">
                Select Time
              </label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setTime(slot)}
                    className={cn(
                      "py-3 rounded-sm font-cormorant text-base transition-all duration-300 border",
                      time === slot
                        ? "bg-primary/15 border-primary/40 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3 block">
                Number of Guests
              </label>
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-12 h-12 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-cormorant text-3xl text-foreground min-w-[3ch] text-center">
                  {guests}
                </span>
                <button
                  onClick={() => setGuests(Math.min(12, guests + 1))}
                  className="w-12 h-12 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <Button
              variant="hero"
              size="lg"
              className="w-full h-14"
              onClick={handleReserve}
              disabled={!date || !time}
            >
              Confirm Reservation
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ReservationSection;
