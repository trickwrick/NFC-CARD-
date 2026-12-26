import Navbar from "@/components/Navbar";
import FeatureCards from "@/components/FeatureCards";
import HowItWorks from "@/components/HowItWorks";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Navbar />
      <main className="flex-1 pt-8">
        <FeatureCards />
        <HowItWorks />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
