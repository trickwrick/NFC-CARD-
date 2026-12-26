"use client";

import { motion } from "framer-motion";
import {
  Video,
  Globe,
  Music,
  Camera,
  MapPin,
  Sparkles,
  Heart,
  ShoppingBag,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

interface TemplateCard {
  name: string;
  username: string;
  bio: string;
  avatarUrl: string;
  cardBg: string;
  avatarBg: string;
  textColor: string;
  subTextColor: string;
  buttonStyle: string;
  badgeStyle: string;
  links: { label: string; icon: React.ReactNode }[];
}

const templates: TemplateCard[] = [
  {
    name: "Minimal White",
    username: "@claire.studio",
    bio: "Product Designer & Writer",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=140&h=140&fit=crop&crop=faces",
    cardBg: "bg-white border border-gray-200/80",
    avatarBg: "bg-gray-100 text-[#171717] border border-gray-200",
    textColor: "text-[#171717]",
    subTextColor: "text-gray-500",
    buttonStyle:
      "bg-gray-50 hover:bg-gray-100 text-[#171717] border border-gray-200/80",
    badgeStyle: "bg-gray-100 text-gray-700",
    links: [
      { label: "Design Portfolio", icon: <Globe className="w-3.5 h-3.5" /> },
      { label: "Weekly Newsletter", icon: <Sparkles className="w-3.5 h-3.5" /> },
      { label: "Shop Templates", icon: <ShoppingBag className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "Dark Premium",
    username: "@alex.studio",
    bio: "Filmmaker & Motion Director",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140&h=140&fit=crop&crop=faces",
    cardBg: "bg-[#141417] border border-white/10",
    avatarBg: "bg-gradient-to-tr from-[#6D5EF5] to-[#EC4899] text-white",
    textColor: "text-white",
    subTextColor: "text-gray-400",
    buttonStyle:
      "bg-white/10 hover:bg-white/15 text-white border border-white/10",
    badgeStyle: "bg-[#6D5EF5]/25 text-[#A78BFA]",
    links: [
      { label: "2026 Showreel", icon: <Video className="w-3.5 h-3.5" /> },
      { label: "LUTs & Presets", icon: <Camera className="w-3.5 h-3.5" /> },
      { label: "Book a Shoot", icon: <Sparkles className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "Purple Creative",
    username: "@nova.beats",
    bio: "Electronic Producer & DJ",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=140&h=140&fit=crop&crop=faces",
    cardBg: "bg-gradient-to-b from-[#6D5EF5] via-[#7C3AED] to-[#4C1D95]",
    avatarBg: "bg-white text-[#6D5EF5]",
    textColor: "text-white",
    subTextColor: "text-purple-100",
    buttonStyle:
      "bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm border border-white/20",
    badgeStyle: "bg-white/20 text-white",
    links: [
      { label: "Latest EP", icon: <Music className="w-3.5 h-3.5" /> },
      { label: "Tour Dates", icon: <Sparkles className="w-3.5 h-3.5" /> },
      { label: "YouTube Mixes", icon: <Video className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "Pink Aesthetic",
    username: "@luna.art",
    bio: "Illustrator & Sticker Shop",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=140&h=140&fit=crop&crop=faces",
    cardBg: "bg-gradient-to-b from-[#FFF0F5] to-[#FFE4EE] border border-pink-200/70",
    avatarBg: "bg-gradient-to-tr from-[#EC4899] to-[#FFB4A2] text-white",
    textColor: "text-[#3B1829]",
    subTextColor: "text-pink-700/75",
    buttonStyle:
      "bg-white/90 hover:bg-white text-[#3B1829] border border-pink-200/70 shadow-xs",
    badgeStyle: "bg-pink-200/70 text-pink-800",
    links: [
      { label: "Sticker Shop", icon: <Heart className="w-3.5 h-3.5" /> },
      { label: "Commissions", icon: <Sparkles className="w-3.5 h-3.5" /> },
      { label: "Instagram", icon: <Camera className="w-3.5 h-3.5" /> },
    ],
  },
  {
    name: "Travel-Inspired",
    username: "@marco.roams",
    bio: "Exploring 40+ countries",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=140&h=140&fit=crop&crop=faces",
    cardBg: "bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#ECFDF5] border border-sky-200/70",
    avatarBg: "bg-[#0284C7] text-white",
    textColor: "text-[#0F172A]",
    subTextColor: "text-slate-600",
    buttonStyle:
      "bg-white hover:bg-sky-50 text-[#0F172A] border border-sky-100 shadow-xs",
    badgeStyle: "bg-sky-100 text-sky-700",
    links: [
      { label: "Bali Travel Guide", icon: <MapPin className="w-3.5 h-3.5" /> },
      { label: "Camera Gear", icon: <Camera className="w-3.5 h-3.5" /> },
      { label: "Travel Vlogs", icon: <Video className="w-3.5 h-3.5" /> },
    ],
  },
];

export default function TemplatesShowcase() {
  return (
    <section id="templates" className="py-16 lg:py-24 bg-[#FAFAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] mb-4">
            Beautiful Templates for{" "}
            <span className="text-[#6D5EF5]">Every Vibe</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Choose from a variety of stunning designs and make it yours.
          </p>
        </motion.div>

        {/* 5 Template Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {templates.map((tpl, index) => (
            <motion.div
              key={tpl.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex flex-col"
            >
              {/* Mini Profile Card */}
              <div
                className={`rounded-[28px] p-5 shadow-md hover:shadow-2xl transition-all flex-1 flex flex-col justify-between ${tpl.cardBg}`}
              >
                <div>
                  {/* Avatar + Info */}
                  <div className="flex flex-col items-center text-center mb-5">
                    <div
                      className={`w-14 h-14 rounded-full p-0.5 shadow-sm mb-2.5 ${tpl.avatarBg}`}
                    >
                      <img
                        src={tpl.avatarUrl}
                        alt={tpl.username}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="inline-flex items-center gap-1">
                      <p className={`text-sm font-bold ${tpl.textColor}`}>
                        {tpl.username}
                      </p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6D5EF5]" />
                    </div>
                    <p className={`text-[11px] mt-0.5 ${tpl.subTextColor}`}>
                      {tpl.bio}
                    </p>
                  </div>

                  {/* Mini Social Links */}
                  <div className="space-y-2">
                    {tpl.links.map((link) => (
                      <div
                        key={link.label}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${tpl.buttonStyle}`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {link.icon}
                          <span className="truncate">{link.label}</span>
                        </div>
                        <ArrowUpRight className="w-3 h-3 opacity-50 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Theme Tag */}
                <div className="mt-5 pt-3 border-t border-black/5 flex justify-center">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide ${tpl.badgeStyle}`}
                  >
                    {tpl.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
