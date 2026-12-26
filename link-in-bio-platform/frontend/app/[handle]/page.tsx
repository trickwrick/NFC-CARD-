import { Suspense } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Camera,
  Video,
  Globe,
  MessageCircle,
  ArrowUpRight,
  Link2,
  Share2,
} from "lucide-react";

const sampleLinks = [
  {
    title: "Portfolio Website",
    subtitle: "Case studies & 2026 work",
    href: "#",
    icon: Globe,
    highlight: true,
  },
  {
    title: "Instagram",
    subtitle: "@mayachen.design",
    href: "#",
    icon: Camera,
    highlight: false,
  },
  {
    title: "YouTube Channel",
    subtitle: "UI/UX tutorials & desk setups",
    href: "#",
    icon: Video,
    highlight: false,
  },
  {
    title: "WhatsApp",
    subtitle: "Chat for freelance inquiries",
    href: "#",
    icon: MessageCircle,
    highlight: false,
  },
];

async function ProfileContent({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;

  return (
    <div className="min-h-screen bg-linear-to-b from-[#F5F3FF] via-white to-[#FFF5F2] py-12 px-4 flex flex-col items-center justify-between">
      <div className="w-full max-w-md mx-auto">
        {/* Top Share Bar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200/80 text-xs font-bold text-[#171717] shadow-xs"
          >
            <Link2 className="w-3.5 h-3.5 text-[#6D5EF5]" />
            <span>Linkly</span>
          </Link>
          <button
            type="button"
            className="p-2.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200/80 text-gray-600 hover:text-[#6D5EF5] shadow-xs cursor-pointer"
            aria-label="Share profile"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-linear-to-tr from-[#6D5EF5] via-[#A78BFA] to-[#FFB4A2] p-0.5 shadow-lg mb-4">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces"
              alt={handle}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="inline-flex items-center gap-1.5">
            <h1 className="text-2xl font-extrabold text-[#171717] capitalize">
              {handle}
            </h1>
            <CheckCircle2 className="w-5 h-5 text-[#6D5EF5]" />
          </div>
          <p className="text-xs font-semibold text-[#6D5EF5] mt-0.5">
            linkly.bio/{handle}
          </p>
          <p className="text-sm text-gray-600 mt-3 max-w-xs leading-relaxed">
            Digital Creator &amp; Product Designer ✨ Sharing tools, presets,
            and ways to connect.
          </p>
        </div>

        {/* Links Stack */}
        <div className="space-y-3.5">
          {sampleLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl transition-all group ${
                  item.highlight
                    ? "bg-[#6D5EF5] text-white shadow-lg shadow-[#6D5EF5]/25 hover:bg-[#5B4CE0]"
                    : "bg-white hover:bg-[#F5F3FF] text-[#171717] border border-gray-200/80 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      item.highlight
                        ? "bg-white/20 text-white"
                        : "bg-[#F5F3FF] text-[#6D5EF5]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold leading-tight">
                      {item.title}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        item.highlight ? "text-white/80" : "text-gray-500"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    item.highlight ? "text-white/80" : "text-gray-400"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-12 text-center">
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#171717] hover:border-[#6D5EF5] shadow-xs transition-all"
        >
          <span>Create your own Linkly</span>
        </Link>
      </div>
    </div>
  );
}

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F3FF] flex items-center justify-center text-sm font-semibold text-[#6D5EF5]">
          Loading profile...
        </div>
      }
    >
      <ProfileContent params={params} />
    </Suspense>
  );
}
