"use client";

import { motion } from "framer-motion";
import {
  Play,
  Sparkles,
  Globe,
  MessageCircle,
  Share2,
  Heart,
  TrendingUp,
  CheckCircle2,
  Camera,
  Video,
  Bell,
  Music,
  ArrowUpRight,
  Wifi,
} from "lucide-react";

const creatorAvatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Organic Abstract Background Shapes */}
      <div className="pointer-events-none absolute -top-36 right-0 w-155 h-155 rounded-full bg-linear-to-br from-[#6D5EF5]/12 via-[#A78BFA]/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-32 -left-28 w-105 h-105 rounded-full bg-linear-to-tr from-[#FFB4A2]/20 via-[#F5F3FF] to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 text-center lg:text-left relative z-10"
          >
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F3FF] border border-[#6D5EF5]/20 text-[#6D5EF5] text-xs sm:text-sm font-semibold mb-6">
              <span>Digital Profiles + NFC Smart Cards</span>
            </div>

            {/* Large Bold Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-[#171717] leading-[1.06] mb-6">
              Your links,
              <br />
              your story.{" "}
              <span className="text-[#6D5EF5] relative inline-block">
                One tap away.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3.5 text-[#FFB4A2]"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C50 2 150 2 198 9"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Share your socials, portfolio, and contact info from one clean
              page—or tap a custom NFC card to open it on any phone.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a
                href="#cta"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white font-semibold text-base shadow-lg shadow-[#6D5EF5]/30 hover:shadow-xl hover:shadow-[#6D5EF5]/40 transition-all hover:-translate-y-0.5 text-center"
              >
                Create Your Page
              </a>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white border border-gray-200 hover:border-[#6D5EF5]/40 hover:bg-[#F5F3FF]/60 text-[#171717] font-semibold text-base transition-all shadow-xs"
              >
                <span className="w-7 h-7 rounded-full bg-[#F5F3FF] text-[#6D5EF5] flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                Watch Demo
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center lg:justify-start gap-3.5">
              <div className="flex -space-x-2.5">
                {creatorAvatars.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt="Creator"
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 font-medium">
                Loved by{" "}
                <span className="font-bold text-[#171717]">creators,</span>{" "}
                freelancers &amp; small teams
              </p>
            </div>
          </motion.div>

          {/* Right Column: Layered 3D-Depth Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 relative flex justify-center items-center py-8 min-h-135"
          >
            {/* Organic Gradient Backdrop */}
            <div className="absolute w-80 h-80 sm:w-105 sm:h-105 rounded-full bg-linear-to-tr from-[#6D5EF5]/20 via-[#A78BFA]/20 to-[#FFB4A2]/25 blur-2xl -z-10" />

            {/* Floating Angled Profile Card (Left Background) */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-8, -6, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute left-0 lg:-left-4 top-20 w-44 rounded-3xl bg-[#171717] text-white p-4 shadow-2xl border border-white/10 -rotate-6 z-0"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-linear-to-tr from-[#6D5EF5] to-[#EC4899] flex items-center justify-center text-xs font-bold">
                  AS
                </div>
                <div>
                  <p className="text-xs font-bold leading-none">@alex.studio</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Filmmaker</p>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-6 rounded-lg bg-white/10 px-2 flex items-center text-[10px] font-medium">
                  2026 Showreel
                </div>
                <div className="h-6 rounded-lg bg-[#6D5EF5] px-2 flex items-center text-[10px] font-medium">
                  LUTs &amp; Presets
                </div>
              </div>
            </motion.div>

            {/* Floating Angled Profile Card (Right Background) */}
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [8, 6, 8] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="hidden sm:block absolute right-0 lg:-right-2 bottom-20 w-44 rounded-3xl bg-linear-to-b from-[#FFF0F5] to-[#FFE4EE] text-[#3B1829] p-4 shadow-xl border border-pink-200/60 rotate-6 z-0"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-linear-to-tr from-[#EC4899] to-[#FFB4A2] text-white flex items-center justify-center text-xs font-bold">
                  LA
                </div>
                <div>
                  <p className="text-xs font-bold leading-none">@luna.art</p>
                  <p className="text-[10px] text-pink-700/70 mt-0.5">
                    Illustrator
                  </p>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-6 rounded-lg bg-white/90 px-2 flex items-center text-[10px] font-semibold">
                  Sticker Shop
                </div>
                <div className="h-6 rounded-lg bg-white/90 px-2 flex items-center text-[10px] font-semibold">
                  Commissions
                </div>
              </div>
            </motion.div>

            {/* Floating Notification Pill: Analytics */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2.5 absolute top-6 left-4 lg:left-6 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-xl shadow-gray-200/70 border border-gray-100"
            >
              <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] text-[#6D5EF5] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-none">
                  Weekly Clicks
                </p>
                <p className="text-sm font-bold text-[#171717] mt-0.5">
                  +2,480 <span className="text-emerald-500 text-xs">↑ 34%</span>
                </p>
              </div>
            </motion.div>

            {/* Floating Notification Pill: New Follower */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.7,
              }}
              className="hidden sm:flex items-center gap-2 absolute top-14 right-2 lg:right-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-lg border border-gray-100"
            >
              <span className="w-6 h-6 rounded-full bg-[#FFB4A2]/30 text-[#E06D53] flex items-center justify-center">
                <Bell className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-[#171717]">
                New subscriber!
              </span>
            </motion.div>

            {/* Floating NFC Business Card (Tap-to-Open Showcase) */}
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [-4, -2, -4] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="hidden sm:flex flex-col justify-between absolute bottom-6 -left-2 lg:-left-6 z-20 w-52 h-32 rounded-2xl bg-linear-to-br from-[#2B263B] via-[#17171C] to-[#0E0E11] text-white p-4 shadow-2xl border border-white/15"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-tight">
                  Linkly<span className="text-[#A78BFA]">.</span> NFC
                </span>
                <Wifi className="w-4 h-4 text-[#A78BFA] rotate-90" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white">
                  Tap Card → Opens Profile
                </p>
                <p className="text-[10px] text-gray-400">linkly.bio/maya</p>
              </div>
            </motion.div>

            {/* Floating Social Icon Bubble */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-12 right-8 sm:right-16 z-20 w-11 h-11 rounded-2xl bg-linear-to-tr from-[#6D5EF5] to-[#8B5CF6] text-white flex items-center justify-center shadow-lg shadow-[#6D5EF5]/30"
            >
              <Music className="w-5 h-5" />
            </motion.div>

            {/* Central Smartphone Frame */}
            <div className="relative z-10 w-73.75 sm:w-78.75 rounded-[46px] bg-[#171717] p-3 shadow-2xl shadow-[#6D5EF5]/25 ring-1 ring-black/15">
              {/* Dynamic Island */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#171717] rounded-full z-20 flex items-center justify-end pr-2">
                <div className="w-2 h-2 rounded-full bg-gray-700" />
              </div>

              {/* Phone Screen */}
              <div className="relative w-full rounded-[36px] bg-linear-to-b from-[#F5F3FF] via-white to-[#FFF5F2] pt-10 pb-6 px-5 overflow-hidden">
                {/* Profile Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-linear-to-tr from-[#6D5EF5] via-[#A78BFA] to-[#FFB4A2] p-0.5 shadow-md mb-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces"
                      alt="Maya Chen"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="inline-flex items-center gap-1">
                    <h3 className="text-base font-bold text-[#171717]">
                      Maya Chen
                    </h3>
                    <CheckCircle2 className="w-4 h-4 text-[#6D5EF5]" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1 max-w-52.5 leading-relaxed">
                    Digital Creator &amp; UI Designer ✨ Sharing tools, presets
                    &amp; daily inspo.
                  </p>
                </div>

                {/* Link Buttons */}
                <div className="mt-5 space-y-2.5">
                  <a
                    href="#templates"
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F5F3FF] border border-gray-100 shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-linear-to-tr from-pink-500 to-orange-400 text-white flex items-center justify-center">
                        <Camera className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#171717]">
                        Instagram
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#6D5EF5] transition-colors" />
                  </a>

                  <a
                    href="#templates"
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F5F3FF] border border-gray-100 shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-red-500 text-white flex items-center justify-center">
                        <Video className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#171717]">
                        YouTube
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#6D5EF5] transition-colors" />
                  </a>

                  <a
                    href="#templates"
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-2xl bg-[#6D5EF5] text-white shadow-md shadow-[#6D5EF5]/30 hover:bg-[#5B4CE0] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center">
                        <Globe className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold">
                        Portfolio Website
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  <a
                    href="#templates"
                    className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-2xl bg-white hover:bg-[#F5F3FF] border border-gray-100 shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                        <MessageCircle className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#171717]">
                        WhatsApp
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#6D5EF5] transition-colors" />
                  </a>
                </div>

                {/* Bottom Social Icons */}
                <div className="mt-5 flex items-center justify-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600">
                    <Camera className="w-3.5 h-3.5" />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600">
                    <Video className="w-3.5 h-3.5" />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600">
                    <Share2 className="w-3.5 h-3.5" />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-[#FFB4A2]">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
