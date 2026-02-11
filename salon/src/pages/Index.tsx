import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandStory from "@/components/BrandStory";
import SignatureServices from "@/components/SignatureServices";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import Testimonials from "@/components/Testimonials";
import LuxuryExperience from "@/components/LuxuryExperience";
import BookingSection from "@/components/BookingSection";

import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <BrandStory />
      <SignatureServices />
      <BeforeAfterGallery />
      <LuxuryExperience />
      <Testimonials />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default Index;
