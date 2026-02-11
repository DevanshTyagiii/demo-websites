// Imports removed as social icons are no longer used

const Footer = () => {
  return (
    <footer className="relative bg-gradient-espresso pt-16 pb-8">
      {/* Copper divider */}
      <div className="divider-copper mb-16" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-cream mb-4">The Brew Room</h3>
            <p className="font-sans text-sm text-taupe/50 leading-relaxed max-w-xs">
              Artisan coffee house crafting slow mornings and honest conversations since 2019.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-copper/60 mb-4">
              Explore
            </p>
            <div className="space-y-3">
              {["Our Story", "Menu", "Gallery", "Community", "Visit Us"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s/g, "")}`}
                  className="block font-sans text-sm text-latte/40 hover:text-copper transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Disclaimer */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-copper/60 mb-4">
              Contact
            </p>
            <p className="font-sans text-sm text-taupe/40 mb-2">hello@thebrewroom.xxx</p>
            <p className="font-sans text-sm text-taupe/40 mb-4">+91 98765 43xxx</p>
            <p className="font-sans text-xs text-taupe/30 italic">
              (this is a demo website showing work from devansh digital studio)
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="divider-copper mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-taupe/30">
            © 2025 The Brew Room.
          </p>
          <p className="font-sans text-xs text-taupe/30">
            Designed by{" "}
            <span className="text-copper/70 font-medium">Devansh Digital Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
