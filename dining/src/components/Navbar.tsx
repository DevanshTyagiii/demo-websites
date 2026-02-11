import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Menu", href: "#menu" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <OliveLogo />
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-xl tracking-wide text-foreground">
                Olive
              </span>
              <span className="font-cormorant text-lg tracking-wide text-primary/80 font-light">
                & Ember
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <Button variant="hero" size="sm" asChild>
              <a href="#reservation">Reserve</a>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button variant="hero" size="lg" asChild>
              <a href="#reservation" onClick={() => setMobileOpen(false)}>
                Reserve a Table
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const OliveLogo = () => (
  <svg
    width="28"
    height="36"
    viewBox="0 0 28 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-primary"
  >
    {/* Olive branch line-art */}
    <path
      d="M14 34C14 34 14 18 14 8"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
    />
    <ellipse cx="8" cy="12" rx="5" ry="3" transform="rotate(-30 8 12)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <ellipse cx="19" cy="10" rx="5" ry="3" transform="rotate(25 19 10)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <ellipse cx="6" cy="20" rx="4.5" ry="2.8" transform="rotate(-40 6 20)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <ellipse cx="21" cy="18" rx="4.5" ry="2.8" transform="rotate(35 21 18)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <ellipse cx="10" cy="27" rx="4" ry="2.5" transform="rotate(-25 10 27)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <ellipse cx="18" cy="26" rx="4" ry="2.5" transform="rotate(20 18 26)"
      stroke="currentColor" strokeWidth="0.7" fill="none" />
    <circle cx="9" cy="14" r="1.5" fill="currentColor" opacity="0.3" />
    <circle cx="18" cy="20" r="1.5" fill="currentColor" opacity="0.3" />
  </svg>
);

export default Navbar;
export { OliveLogo };
