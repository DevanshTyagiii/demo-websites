import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import SeasonalMenu from "@/components/SeasonalMenu";
import DiningExperiences from "@/components/DiningExperiences";
import ReservationSection from "@/components/ReservationSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <SeasonalMenu />
      <DiningExperiences />
      <ReservationSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <FooterSection />
    </div>
  );
};

export default Index;
