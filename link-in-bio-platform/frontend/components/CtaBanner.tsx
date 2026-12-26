"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Link2 } from "lucide-react";

export default function CtaBanner() {
  return (
    <section id="cta" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#FFE8E2] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-lg shadow-[#6D5EF5]/10 border border-[#6D5EF5]/15"
      >
        {/* Decorative Background Elements */}
        <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#6D5EF5]/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#FFB4A2]/25 blur-2xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 text-[#6D5EF5] text-xs font-bold mb-5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free Forever Plan Available</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#171717] mb-4 leading-tight">
              Ready to create your{" "}
              <span className="text-[#6D5EF5]">Linkly</span> page?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Join thousands of creators and businesses today.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white font-semibold text-base shadow-lg shadow-[#6D5EF5]/30 hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right CSS Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-56 sm:w-72 sm:h-64">
              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-2 left-4 right-4 bg-white rounded-2xl p-4 shadow-xl shadow-[#6D5EF5]/15 border border-white"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#6D5EF5] text-white flex items-center justify-center">
                    <Link2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="h-3 w-24 bg-[#171717] rounded-full mb-1.5" />
                    <div className="h-2 w-16 bg-gray-300 rounded-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-8 w-full rounded-xl bg-[#F5F3FF] border border-[#6D5EF5]/15" />
                  <div className="h-8 w-full rounded-xl bg-[#FFF5F2] border border-[#FFB4A2]/30" />
                  <div className="h-8 w-full rounded-xl bg-[#6D5EF5]" />
                </div>
              </motion.div>

              {/* Accent Pill */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute -bottom-2 right-0 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-[#171717]">
                  Live in 60 seconds
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
