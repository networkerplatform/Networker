import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ConnectSection from "@/components/ConnectSection";
import PublicationsSection from "@/components/PublicationsSection";
import WhySection from "@/components/WhySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ConnectSection />
    <PublicationsSection />
    <WhySection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
