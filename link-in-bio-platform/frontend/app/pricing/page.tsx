import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to launch your personal Linkly profile.",
    features: [
      "Unlimited links & social icons",
      "Custom linkly.bio/yourname URL",
      "QR code sharing",
      "Basic click analytics",
    ],
    cta: "Start for free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For creators and professionals who want full customization.",
    features: [
      "Everything in Free",
      "All premium themes & fonts",
      "Detailed link & geo analytics",
      "Priority support",
    ],
    cta: "Get Pro",
    href: "/signup",
    highlighted: true,
  },
  {
    name: "NFC Bundle",
    price: "$29",
    period: "one-time card + Pro",
    description: "Custom matte NFC Business Card paired with your digital profile.",
    features: [
      "1 Custom Linkly NFC Business Card",
      "Tap-to-open any smartphone",
      "3 months of Linkly Pro included",
      "Free worldwide shipping",
    ],
    cta: "Order NFC Card",
    href: "/nfc-products",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <Navbar />
      <main className="flex-1 py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Simple Pricing
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#171717] mb-4">
              Start free. Upgrade when you{" "}
              <span className="text-[#6D5EF5]">grow.</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Use Linkly online for free, or bundle with our NFC Smart Cards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-4xl p-8 flex flex-col justify-between transition-all ${
                  plan.highlighted
                    ? "bg-[#171717] text-white shadow-2xl ring-2 ring-[#6D5EF5]"
                    : "bg-[#FAFAFC] border border-gray-200/80 text-[#171717]"
                }`}
              >
                <div>
                  <h2 className="text-xl font-bold mb-2">{plan.name}</h2>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      / {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 ${
                      plan.highlighted ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#6D5EF5] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.href}
                  className={`w-full py-3.5 rounded-full text-center text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white"
                      : "bg-[#171717] hover:bg-[#6D5EF5] text-white"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
