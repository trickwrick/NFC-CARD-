import Navbar from "@/components/Navbar";
import TemplatesShowcase from "@/components/TemplatesShowcase";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function TemplatesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Navbar />
      <main className="flex-1 pt-8">
        <TemplatesShowcase />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
