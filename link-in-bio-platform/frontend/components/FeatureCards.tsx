"use client";

import { motion } from "framer-motion";
import {
  Link2,
  Palette,
  BarChart3,
  QrCode,
  Sparkles,
  ExternalLink,
  ScanLine,
} from "lucide-react";

export default function FeatureCards() {
  return (
    <section id="features" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Powerful Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
            Everything you need to{" "}
            <span className="text-[#6D5EF5]">stand out.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: All Links in One Place (Wide - 7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="md:col-span-7 rounded-[32px] bg-gradient-to-br from-[#F5F3FF] via-white to-[#EDE9FE]/70 border border-[#6D5EF5]/15 p-7 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-[#6D5EF5]/10 transition-all flex flex-col justify-between overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="max-w-xs">
                <div className="w-12 h-12 rounded-2xl bg-[#6D5EF5] text-white flex items-center justify-center shadow-md shadow-[#6D5EF5]/25 mb-5">
                  <Link2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#171717] mb-2">
                  All Links in One Place
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Organize your socials, store, music, and portfolio into one
                  clean, shareable hub.
                </p>
              </div>

              {/* Mini UI Preview */}
              <div className="flex-1 max-w-[240px] bg-white rounded-2xl p-3.5 shadow-md border border-gray-100 space-y-2 self-center sm:self-end">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F5F3FF] text-[#6D5EF5] text-xs font-semibold">
                  <span>Latest YouTube Video</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#FFF5F2] text-[#171717] text-xs font-semibold">
                  <span>Shop Merch Store</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 text-[#171717] text-xs font-semibold">
                  <span>Book a Call</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Customizable Profile (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="md:col-span-5 rounded-[32px] bg-gradient-to-br from-[#FFF5F2] via-white to-[#FFE8E2]/60 border border-[#FFB4A2]/30 p-7 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-[#FFB4A2]/15 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FFB4A2] text-[#171717] flex items-center justify-center shadow-sm mb-5">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#171717] mb-2">
                Customizable Profile
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                Match your personal brand with custom colors, fonts, and
                button styles.
              </p>
            </div>

            {/* Mini Theme Palette Preview */}
            <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500">
                Theme Palette
              </span>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6D5EF5] ring-2 ring-offset-2 ring-[#6D5EF5]" />
                <span className="w-6 h-6 rounded-full bg-[#FFB4A2]" />
                <span className="w-6 h-6 rounded-full bg-[#171717]" />
                <span className="w-6 h-6 rounded-full bg-[#EDE9FE]" />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Smart Analytics (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            whileHover={{ y: -4 }}
            className="md:col-span-5 rounded-[32px] bg-gradient-to-br from-[#F5F3FF] to-white border border-[#6D5EF5]/15 p-7 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-[#6D5EF5]/10 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#6D5EF5]/10 text-[#6D5EF5] flex items-center justify-center mb-5">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#171717] mb-2">
                Smart Analytics
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                Track clicks, views, and top-performing links in real time.
              </p>
            </div>

            {/* Mini Animated Bar Chart */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-end justify-between gap-2 h-16">
                {[40, 65, 50, 85, 70, 100, 80].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-lg bg-[#6D5EF5]/20 overflow-hidden flex items-end h-full"
                  >
                    <div
                      style={{ height: `${height}%` }}
                      className={`w-full rounded-t-lg ${
                        i === 5 ? "bg-[#6D5EF5]" : "bg-[#6D5EF5]/60"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 4: QR Code Sharing (Wide - 7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-7 rounded-[32px] bg-gradient-to-br from-[#171717] to-[#26262C] text-white p-7 sm:p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="max-w-xs">
              <div className="w-12 h-12 rounded-2xl bg-[#6D5EF5] text-white flex items-center justify-center shadow-md shadow-[#6D5EF5]/30 mb-5">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                QR Code Sharing
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Generate an instant, scannable QR code for events, packaging,
                and business cards.
              </p>
            </div>

            {/* Stylized QR Preview Card */}
            <div className="bg-white text-[#171717] rounded-3xl p-4 shadow-xl flex flex-col items-center gap-2 shrink-0">
              <div className="w-24 h-24 rounded-2xl bg-[#F5F3FF] border-2 border-dashed border-[#6D5EF5]/40 flex items-center justify-center relative">
                <QrCode className="w-14 h-14 text-[#171717]" />
                <ScanLine className="w-5 h-5 text-[#6D5EF5] absolute -top-2 -right-2 bg-white rounded-full p-0.5 shadow" />
              </div>
              <span className="text-[11px] font-bold text-[#6D5EF5]">
                Scan to Connect
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
