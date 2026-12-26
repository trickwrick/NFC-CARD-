import { Link2, Camera, Globe, Video, Share2 } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Help", href: "#faq" },
  { label: "Contact", href: "#cta" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-gray-100">
          {/* Left: Brand */}
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-[#6D5EF5] flex items-center justify-center text-white">
                <Link2 className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#171717]">
                Linkly
              </span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed">
              The modern link-in-bio platform built for creators, brands, and
              businesses to share everything in one place.
            </p>
          </div>

          {/* Right: Links & Social Icons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
            <nav className="flex flex-wrap items-center gap-6">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-[#6D5EF5] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#F5F3FF] text-[#6D5EF5] hover:bg-[#6D5EF5] hover:text-white flex items-center justify-center transition-colors"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-[#F5F3FF] text-[#6D5EF5] hover:bg-[#6D5EF5] hover:text-white flex items-center justify-center transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#F5F3FF] text-[#6D5EF5] hover:bg-[#6D5EF5] hover:text-white flex items-center justify-center transition-colors"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Website"
                className="w-9 h-9 rounded-full bg-[#F5F3FF] text-[#6D5EF5] hover:bg-[#6D5EF5] hover:text-white flex items-center justify-center transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; 2026 Linkly. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-gray-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
