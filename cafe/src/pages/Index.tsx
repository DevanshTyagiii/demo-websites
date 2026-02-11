import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import BrewsSection from "@/components/BrewsSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import CommunitySection from "@/components/CommunitySection";
import LocationSection from "@/components/LocationSection";

import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StorySection />
      <BrewsSection />
      <MenuSection />
      <GallerySection />
      <CommunitySection />
      <LocationSection />

      <Footer />
    </div>
  );
};

export default Index;
