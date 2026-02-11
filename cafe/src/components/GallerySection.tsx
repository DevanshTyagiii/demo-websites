import { useState } from "react";
import { X } from "lucide-react";
import FadeInSection from "./FadeInSection";
import cafeInterior from "@/assets/cafe-interior.jpg";
import latteArt from "@/assets/latte-art.jpg";
import pourOver from "@/assets/pour-over.jpg";
import cafeCorner from "@/assets/cafe-corner.jpg";
import heroCoffee from "@/assets/hero-coffee.jpg";
import communityEvent from "@/assets/community-event.jpg";

const images = [
  { src: cafeInterior, alt: "Our café interior", span: "md:col-span-2 md:row-span-2" },
  { src: latteArt, alt: "Latte art", span: "" },
  { src: pourOver, alt: "Pour-over brewing", span: "" },
  { src: cafeCorner, alt: "Cozy corner", span: "md:row-span-2" },
  { src: heroCoffee, alt: "Fresh espresso", span: "" },
  { src: communityEvent, alt: "Coffee workshop", span: "" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-copper/70 mb-4 text-center">
            Ambience & Space
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream text-center mb-4">
            Feel the <span className="italic text-gradient-copper">Warmth</span>
          </h2>
          <div className="divider-copper max-w-24 mx-auto mb-16" />
        </FadeInSection>

        <FadeInSection delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[220px]">
            {images.map((img, i) => (
              <div
                key={i}
                className={`relative group cursor-pointer overflow-hidden rounded-sm ${img.span}`}
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-all duration-500 flex items-center justify-center">
                  <span className="text-cream/0 group-hover:text-cream/90 transition-all duration-500 font-sans text-xs tracking-widest uppercase">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>

      {/* Demo Disclaimer - positioned relative to section */}
      <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
        <p className="font-sans text-[10px] text-taupe/50 italic tracking-wide font-medium bg-background/20 backdrop-blur-sm px-2 py-1 rounded-sm border border-copper/10">
          (this is a demo website showing work of devansh digital studio)
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream/60 hover:text-cream transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <img
            src={lightbox}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] object-contain rounded-sm"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
