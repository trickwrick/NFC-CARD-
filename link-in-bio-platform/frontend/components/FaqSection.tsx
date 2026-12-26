"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do people need an app to tap my Linkly NFC card?",
    answer:
      "No app is needed. Almost all modern iPhones and Android phones have built-in NFC readers. Just tap your card near the top or back of their phone, and your Linkly profile opens right in their browser.",
  },
  {
    question: "Can I use Linkly without buying an NFC card?",
    answer:
      "Yes! Linkly works completely standalone as a digital link-in-bio platform. You can share your linkly.bio/yourname URL on Instagram, TikTok, YouTube, or via QR code for free.",
  },
  {
    question: "Can I update my links after my NFC card is printed?",
    answer:
      "Anytime. Your NFC card points to your Linkly profile URL, so whenever you add, edit, or reorder links in your dashboard, your card updates instantly.",
  },
  {
    question: "How many links can I add to my profile?",
    answer:
      "You can add unlimited links—social profiles, WhatsApp, portfolio, payment links, YouTube videos, and more—even on the Free plan.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] mb-3">
            Frequently Asked <span className="text-[#6D5EF5]">Questions</span>
          </h2>
          <p className="text-base text-gray-600">
            Everything you need to know about Linkly profiles and NFC cards.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#171717]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6D5EF5] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
