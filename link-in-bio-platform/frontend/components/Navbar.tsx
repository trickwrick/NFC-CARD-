"use client";

import { useState } from "react";
import Link from "next/link";
import { Link2, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Features", href: "/features" },
  { label: "NFC Products", href: "/nfc-products" },
  { label: "Templates", href: "/templates" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="bg-white/95 backdrop-blur-md rounded-full border border-gray-200/80 shadow-lg shadow-black/4 px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Left: Brand Logo + Navigation Links */}
          <div className="flex items-center gap-8 lg:gap-10">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <span className="text-xl font-extrabold tracking-tight text-[#171717]">
                Linkly
              </span>
              <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <Link2 className="w-4 h-4" strokeWidth={2.5} />
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 lg:gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-[#171717]/80 hover:text-[#6D5EF5] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Log in + Dark Pill CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="px-3 py-2 text-sm font-semibold text-[#171717] hover:text-[#6D5EF5] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2.5 rounded-full bg-[#171717] hover:bg-[#6D5EF5] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Sign up free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-full text-gray-700 hover:bg-gray-100"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden mt-2 bg-white rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden"
            >
              <div className="px-5 py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-base font-medium text-[#171717] hover:text-[#6D5EF5]"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-full border border-gray-200 text-sm font-semibold text-[#171717]"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-full bg-[#171717] text-white text-sm font-semibold"
                  >
                    Sign up free
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
