import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Community", href: "#community" },
  { label: "Visit", href: "#location" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-serif text-xl md:text-2xl tracking-wide text-cream">
          The Brew Room
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-sans tracking-widest uppercase text-latte/70 hover:text-copper transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#location"
            className="ml-4 px-5 py-2 text-sm font-sans tracking-widest uppercase border border-copper/40 text-copper hover:bg-copper/10 transition-all duration-300 rounded-sm"
          >
            Get Directions
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border/30 mt-2">
          <div className="flex flex-col items-center py-8 gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-sans tracking-widest uppercase text-latte/70 hover:text-copper transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#location"
              onClick={() => setMobileOpen(false)}
              className="px-5 py-2 text-sm tracking-widest uppercase border border-copper/40 text-copper rounded-sm"
            >
              Get Directions
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
