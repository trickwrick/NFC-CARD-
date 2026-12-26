import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DualServiceShowcase from "@/components/DualServiceShowcase";
import FeatureCards from "@/components/FeatureCards";
import HowItWorks from "@/components/HowItWorks";
import TemplatesShowcase from "@/components/TemplatesShowcase";
import FaqSection from "@/components/FaqSection";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DualServiceShowcase />
        <FeatureCards />
        <HowItWorks />
        <TemplatesShowcase />
        <FaqSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
