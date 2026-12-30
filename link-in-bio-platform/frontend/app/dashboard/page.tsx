"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import {
  Link2,
  Plus,
  ExternalLink,
  Copy,
  Check,
  Wifi,
  BarChart3,
  Trash2,
  Eye,
  LogOut,
  Palette,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

interface LinkItem {
  id: number;
  title: string;
  url: string;
  clicks: number;
  active: boolean;
}

const initialLinks: LinkItem[] = [
  {
    id: 1,
    title: "Portfolio Website",
    url: "https://mayachen.design",
    clicks: 412,
    active: true,
  },
  {
    id: 2,
    title: "Instagram",
    url: "https://instagram.com/mayachen",
    clicks: 289,
    active: true,
  },
];

const themes = [
  {
    id: "minimal-white",
    name: "Minimal White",
    bg: "bg-white text-[#171717]",
    btn: "bg-gray-100 text-[#171717]",
    dot: "bg-gray-200",
  },
  {
    id: "dark-premium",
    name: "Dark Premium",
    bg: "bg-[#141417] text-white",
    btn: "bg-white/10 text-white",
    dot: "bg-[#141417]",
  },
  {
    id: "purple-creative",
    name: "Purple Creative",
    bg: "bg-linear-to-b from-[#6D5EF5] to-[#4C1D95] text-white",
    btn: "bg-white/20 text-white",
    dot: "bg-[#6D5EF5]",
  },
  {
    id: "pink-aesthetic",
    name: "Pink Aesthetic",
    bg: "bg-linear-to-b from-[#FFF0F5] to-[#FFE4EE] text-[#3B1829]",
    btn: "bg-white text-[#3B1829]",
    dot: "bg-pink-300",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [links, setLinks] = useState<LinkItem[]>(initialLinks);
  const [handle, setHandle] = useState("maya");
  const [displayName, setDisplayName] = useState("Maya Chen");
  const [bio, setBio] = useState("Digital Creator & UI Designer ✨");
  const [theme, setTheme] = useState("minimal-white");
  const [views, setViews] = useState(1284);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("linkly_token");
    if (!token) return;
    fetch(`${API_URL}/api/profiles/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((profile) => {
        if (!profile) return;
        if (profile.handle) setHandle(profile.handle);
        if (profile.displayName) setDisplayName(profile.displayName);
        if (profile.bio) setBio(profile.bio);
        if (profile.theme) setTheme(profile.theme);
        if (typeof profile.views === "number") setViews(profile.views);
        if (Array.isArray(profile.links) && profile.links.length > 0) {
          setLinks(
            profile.links.map(
              (
                l: {
                  _id?: string;
                  title: string;
                  url: string;
                  clicks?: number;
                  isActive?: boolean;
                },
                i: number
              ) => ({
                id: l._id ? Number(l._id.slice(-6)) || i + 1 : i + 1,
                title: l.title,
                url: l.url,
                clicks: l.clicks ?? 0,
                active: l.isActive ?? true,
              })
            )
          );
        }
      })
      .catch(() => {});
  }, []);

  const syncProfileToApi = async (
    updatedLinks: LinkItem[],
    nextName = displayName,
    nextBio = bio,
    nextTheme = theme
  ) => {
    const token = localStorage.getItem("linkly_token");
    if (!token) return;
    await fetch(`${API_URL}/api/profiles/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        displayName: nextName,
        bio: nextBio,
        theme: nextTheme,
        links: updatedLinks.map((l) => ({
          title: l.title,
          url: l.url,
          clicks: l.clicks,
          isActive: l.active,
        })),
      }),
    }).catch(() => {});
    setSavedMsg("Saved!");
    setTimeout(() => setSavedMsg(""), 1800);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(`https://linkly.bio/${handle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;
    const updated = [
      {
        id: Date.now(),
        title: newTitle.trim(),
        url: newUrl.trim(),
        clicks: 0,
        active: true,
      },
      ...links,
    ];
    setLinks(updated);
    syncProfileToApi(updated);
    setNewTitle("");
    setNewUrl("");
  };

  const handleDelete = (id: number) => {
    const updated = links.filter((l) => l.id !== id);
    setLinks(updated);
    syncProfileToApi(updated);
  };

  const handleLogout = () => {
    localStorage.removeItem("linkly_token");
    localStorage.removeItem("linkly_user");
    router.push("/login");
  };

  const activeThemeObj =
    themes.find((t) => t.id === theme) || themes[0];

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#171717]">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200/80 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight">
                Linkly
              </span>
              <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white">
                <Link2 className="w-4 h-4" strokeWidth={2.5} />
              </div>
            </Link>
            {savedMsg && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                {savedMsg}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={`/${handle}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold hover:bg-[#EDE9FE] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Live Profile</span>
            </Link>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#6D5EF5] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Share Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Creator Studio */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Profile, Theme & Links Editor */}
        <div className="lg:col-span-7 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">Profile Views</p>
              <p className="text-2xl font-extrabold mt-1">{views}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">Total Links</p>
              <p className="text-2xl font-extrabold text-[#6D5EF5] mt-1">
                {links.length}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">NFC Taps</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">
                142
              </p>
            </div>
          </div>

          {/* Profile Info & Theme */}
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6D5EF5]" />
                <span>Profile &amp; Theme</span>
              </h2>
              <button
                type="button"
                onClick={() => syncProfileToApi(links)}
                className="px-4 py-1.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer"
              >
                Save Profile
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Display Name"
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
              />
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Short Bio"
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
              />
            </div>
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <Palette className="w-4 h-4 text-gray-400 mr-1" />
              {themes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTheme(t.id);
                    syncProfileToApi(links, displayName, bio, t.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    theme === t.id
                      ? "border-[#6D5EF5] bg-[#F5F3FF] text-[#6D5EF5]"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${t.dot}`} />
                  <span>{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Add New Link */}
          <form
            onSubmit={handleAddLink}
            className="bg-white rounded-3xl border border-gray-200/80 p-6 space-y-4"
          >
            <h2 className="text-base font-bold">Add a new link</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Link title (e.g. Behance)"
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
              />
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://..."
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Link</span>
            </button>
          </form>

          {/* Links List */}
          <div className="space-y-3">
            {links.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{item.title}</p>
                  <p className="text-xs text-gray-500 truncate">{item.url}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500">
                    <BarChart3 className="w-3.5 h-3.5 text-[#6D5EF5]" />
                    {item.clicks}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete link"
                    className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live Mobile Preview + Connected NFC Card */}
        <div className="lg:col-span-5 space-y-6 flex flex-col items-center">
          {/* Live Smartphone Preview */}
          <div className="w-76 rounded-[44px] bg-[#171717] p-3 shadow-2xl">
            <div
              className={`w-full min-h-115 rounded-[34px] p-5 flex flex-col items-center text-center transition-colors ${activeThemeObj.bg}`}
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces"
                alt={displayName}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-[#6D5EF5]/30 mt-3 mb-3"
              />
              <h3 className="text-base font-extrabold">{displayName}</h3>
              <p className="text-[11px] opacity-75 mt-1 mb-5 max-w-48">
                {bio}
              </p>

              <div className="w-full space-y-2.5">
                {links.map((l) => (
                  <div
                    key={l.id}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${activeThemeObj.btn}`}
                  >
                    <span className="truncate">{l.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Connected NFC Card */}
          <div className="w-full max-w-sm bg-linear-to-br from-[#171717] via-[#1E1E24] to-[#2A2438] text-white rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-extrabold">
                Linkly<span className="text-[#A78BFA]">.</span> NFC
              </span>
              <Wifi className="w-5 h-5 text-[#A78BFA] rotate-90" />
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
              Connected Card
            </p>
            <p className="text-base font-bold mb-3">
              linkly.bio/{handle}
            </p>
            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
              <span className="text-emerald-400 font-semibold">
                ● Active &amp; Linked
              </span>
              <Link
                href={`/${handle}`}
                className="inline-flex items-center gap-1 text-white/80 hover:text-white"
              >
                <span>Test Tap</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
