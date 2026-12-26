import Navbar from "@/components/Navbar";
import DualServiceShowcase from "@/components/DualServiceShowcase";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function NfcProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Navbar />
      <main className="flex-1 pt-8">
        <DualServiceShowcase />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
