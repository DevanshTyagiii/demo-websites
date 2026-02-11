

const Footer = () => {
  return (
    <footer id="contact" className="relative pt-20 pb-10 px-6">
      <div className="absolute inset-0 bg-gradient-to-t from-midnight to-background" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="gold-divider mb-16" />

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-serif text-3xl tracking-[0.15em] mb-6">AURA</h3>
            <p className="font-sans text-xs text-muted-foreground leading-relaxed">
              A private beauty atelier dedicated to the art of
              refined elegance and transformative experiences.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-champagne mb-6">
              Visit Us
            </h4>
            <p className="font-sans text-xs text-muted-foreground leading-loose">
              42 Serenity Lane, Bandra West
              <br />
              Mumbai, 400050
              <br />
              <br />
              Tue – Sun: 10:00 AM – 8:00 PM
              <br />
              Monday: By appointment only
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-champagne mb-6">
              Connect
            </h4>
            <p className="font-sans text-xs text-muted-foreground mb-4">
              info@aurasalon.com
              <br />
              xxx
              <br />
              +91 99999 99999
            </p>
            <p className="font-sans text-[10px] text-muted-foreground mt-4 italic opacity-70">
              (This is a demo website showing work from Devansh Digital Studio)
            </p>
          </div>
        </div>
        <div className="gold-divider mb-8" />


        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[10px] text-muted-foreground tracking-wider">
            © 2026 AURA SALON. ALL RIGHTS RESERVED.
          </p>
          <p className="font-sans text-[10px] text-muted-foreground tracking-wider">
            CRAFTED WITH PRECISION BY DEVANSH DIGITAL STUDIO
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
