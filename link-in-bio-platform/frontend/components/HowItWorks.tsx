"use client";

import { motion } from "framer-motion";
import { UserPlus, Paintbrush, Share2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Account",
    description: "Claim your unique Linkly handle in seconds—completely free.",
    icon: UserPlus,
    accent: "from-[#6D5EF5] to-[#8B5CF6]",
  },
  {
    number: "02",
    title: "Customize Your Page",
    description: "Add your links, pick a vibe, and style your profile effortlessly.",
    icon: Paintbrush,
    accent: "from-[#8B5CF6] to-[#A78BFA]",
  },
  {
    number: "03",
    title: "Share & Grow",
    description: "Drop your Linkly URL everywhere and watch your audience grow.",
    icon: Share2,
    accent: "from-[#6D5EF5] to-[#EC4899]",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-16 lg:py-24 bg-white overflow-hidden"
    >
      {/* Subtle Background Shapes */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[260px] rounded-full bg-[#F5F3FF]/70 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
            Get started in just{" "}
            <span className="text-[#6D5EF5]">3 simple steps.</span>
          </h2>
        </motion.div>

        {/* Steps Grid with Animated Connecting Line */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {/* Desktop Animated Connecting Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ originX: 0 }}
            aria-hidden="true"
            className="hidden md:block absolute top-12 left-[18%] right-[18%] h-0.5 border-t-2 border-dashed border-[#6D5EF5]/35 z-0"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -4 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                {/* Large Illustrated Icon */}
                <div className="relative mb-6">
                  <div
                    className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.accent} text-white flex items-center justify-center shadow-xl shadow-[#6D5EF5]/25 ring-8 ring-[#F5F3FF] group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-10 h-10" strokeWidth={1.9} />
                  </div>
                  <span className="absolute -top-2 -right-2 px-2.5 py-1 rounded-full bg-[#FFB4A2] text-[#171717] text-xs font-extrabold shadow-md ring-2 ring-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#171717] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 max-w-xs leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
