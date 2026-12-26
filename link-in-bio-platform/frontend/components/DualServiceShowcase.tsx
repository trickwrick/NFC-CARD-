"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Wifi,
  CreditCard,
  Tag,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  QrCode,
  BarChart3,
} from "lucide-react";

export default function DualServiceShowcase() {
  return (
    <section
      id="nfc-products"
      className="py-16 lg:py-24 bg-[#FAFAFC] border-y border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Two Connected Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] mb-4">
            Digital Profiles Meet{" "}
            <span className="text-[#6D5EF5]">Smart NFC Hardware</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Use our Link-in-Bio platform independently online, or pair it with
            a custom NFC card to share your profile with a single tap.
          </p>
        </motion.div>

        {/* Two Prominent Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Service 1: Create Your Digital Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="rounded-4xl bg-white border border-gray-200/80 p-8 sm:p-10 shadow-sm hover:shadow-xl hover:shadow-[#6D5EF5]/10 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold mb-5">
                <Globe className="w-3.5 h-3.5" />
                <span>Digital Profile Platform</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] mb-3">
                Create Your Digital Profile
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Build a personalized link-in-bio page with your social media,
                WhatsApp, portfolio, payment links, and contact details—ready
                for any bio or QR code.
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mb-8">
                {[
                  "Custom profile URL (linkly.bio/yourname)",
                  "Themes, templates & QR code sharing",
                  "Real-time link & profile analytics",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#171717]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6D5EF5] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Preview + CTA */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] text-[#6D5EF5] flex items-center justify-center">
                  <QrCode className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#FFF5F2] text-[#E06D53] flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-gray-500">
                  Works standalone
                </span>
              </div>

              <a
                href="#templates"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white text-sm font-semibold shadow-md shadow-[#6D5EF5]/25 transition-all"
              >
                <span>Create Your Digital Profile</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Service 2: Explore NFC Smart Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-4xl bg-linear-to-br from-[#171717] via-[#1E1E24] to-[#2A2438] text-white p-8 sm:p-10 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between relative overflow-hidden"
          >
            {/* Subtle Purple Glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#6D5EF5]/25 blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#A78BFA] text-xs font-bold mb-5">
                <Wifi className="w-3.5 h-3.5 rotate-90" />
                <span>NFC Smart Products</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Explore NFC Smart Products
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                Connect your digital profile to sleek NFC Business Cards, Smart
                Tags, and custom branded products. Tap any compatible smartphone
                to open your profile instantly.
              </p>

              {/* Visual NFC Card + Smart Tag Showcase */}
              <div className="relative mb-8 flex flex-col sm:flex-row items-center gap-5">
                {/* Realistic 3D-style NFC Business Card */}
                <motion.div
                  whileHover={{ rotate: -1, scale: 1.03 }}
                  className="w-full sm:w-64 h-40 rounded-2xl bg-linear-to-br from-[#2B263B] via-[#17171C] to-[#0E0E11] border border-white/15 p-5 shadow-2xl flex flex-col justify-between relative overflow-hidden shrink-0"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#6D5EF5]/30 blur-xl" />
                  <div className="flex items-center justify-between relative z-10">
                    <span className="text-sm font-extrabold tracking-tight text-white">
                      Linkly<span className="text-[#A78BFA]">.</span>
                    </span>
                    <Wifi className="w-5 h-5 text-[#A78BFA] rotate-90" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs font-bold text-white">Maya Chen</p>
                    <p className="text-[11px] text-gray-400">linkly.bio/maya</p>
                  </div>
                </motion.div>

                {/* Product Pills */}
                <div className="grid grid-cols-1 gap-2.5 w-full">
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3 flex items-center gap-2.5">
                    <CreditCard className="w-4 h-4 text-[#A78BFA] shrink-0" />
                    <span className="text-xs font-semibold">NFC Business Cards</span>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3 flex items-center gap-2.5">
                    <Tag className="w-4 h-4 text-[#FFB4A2] shrink-0" />
                    <span className="text-xs font-semibold">NFC Smart Tags</span>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3 flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold">Tap-to-Open Profile</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Tap-to-Share Badge + CTA */}
            <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-gray-300">
                  No app required to tap &amp; view
                </span>
              </div>

              <a
                href="#cta"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#171717] hover:bg-[#F5F3FF] text-sm font-semibold shadow-md transition-all"
              >
                <span>Explore NFC Smart Products</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
