"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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
  {
    id: 3,
    title: "YouTube Channel",
    url: "https://youtube.com/@mayachen",
    clicks: 164,
    active: true,
  },
];

export default function DashboardPage() {
  const [links, setLinks] = useState<LinkItem[]>(initialLinks);
  const [handle, setHandle] = useState("maya");
  const [views, setViews] = useState(1284);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [copied, setCopied] = useState(false);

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
        if (typeof profile.views === "number") setViews(profile.views);
        if (Array.isArray(profile.links) && profile.links.length > 0) {
          setLinks(
            profile.links.map((l: { _id?: string; title: string; url: string; clicks?: number; isActive?: boolean }, i: number) => ({
              id: l._id ? Number(l._id.slice(-6)) || i + 1 : i + 1,
              title: l.title,
              url: l.url,
              clicks: l.clicks ?? 0,
              active: l.isActive ?? true,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const syncLinksToApi = async (updated: LinkItem[]) => {
    const token = localStorage.getItem("linkly_token");
    if (!token) return;
    await fetch(`${API_URL}/api/profiles/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        links: updated.map((l) => ({
          title: l.title,
          url: l.url,
          clicks: l.clicks,
          isActive: l.active,
        })),
      }),
    }).catch(() => {});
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
    syncLinksToApi(updated);
    setNewTitle("");
    setNewUrl("");
  };

  const handleDelete = (id: number) => {
    const updated = links.filter((l) => l.id !== id);
    setLinks(updated);
    syncLinksToApi(updated);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#171717]">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight">
              Linkly
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white">
              <Link2 className="w-4 h-4" strokeWidth={2.5} />
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={`/${handle}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold hover:bg-[#EDE9FE] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Live Profile</span>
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Links & Add Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">Profile Views</p>
              <p className="text-2xl font-extrabold mt-1">{views}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">Link Clicks</p>
              <p className="text-2xl font-extrabold text-[#6D5EF5] mt-1">865</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4">
              <p className="text-xs text-gray-500 font-medium">NFC Taps</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">
                142
              </p>
            </div>
          </div>

          {/* Add New Link */}
          <form
            onSubmit={handleAddLink}
            className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-xs space-y-4"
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

        {/* Right: Linked NFC Card & Mini Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-linear-to-br from-[#171717] via-[#1E1E24] to-[#2A2438] text-white rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-extrabold">
                Linkly<span className="text-[#A78BFA]">.</span> NFC
              </span>
              <Wifi className="w-5 h-5 text-[#A78BFA] rotate-90" />
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
              Connected Card
            </p>
            <p className="text-base font-bold mb-4">
              Matte Black Business Card
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
              <span className="text-emerald-400 font-semibold">
                ● Active &amp; Linked
              </span>
              <Link
                href="/maya"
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
