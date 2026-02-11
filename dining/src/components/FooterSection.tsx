import { OliveLogo } from "./Navbar";

const FooterSection = () => {
  return (
    <footer className="relative py-16 bg-grain">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Logo & tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <OliveLogo />
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl tracking-wide text-foreground">Olive</span>
                <span className="font-cormorant text-lg tracking-wide text-primary/80 font-light">& Ember</span>
              </div>
            </div>
            <p className="font-cormorant text-sm text-muted-foreground italic">
              Where earth meets ember.<br />A Mediterranean fine dining experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-primary/70 mb-4">Navigate</p>
            {["Philosophy", "Menu", "Experiences", "Gallery", "Reservations", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>


        </div>

        <div className="gold-line mt-12 mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-muted-foreground/60">
            © 2026 Olive & Ember. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-xs text-muted-foreground/60 hover:text-primary/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-xs text-muted-foreground/60 hover:text-primary/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
