"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import {
  Link2,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Wifi,
} from "lucide-react";
import { motion } from "framer-motion";

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [handle, setHandle] = useState("maya");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, handle, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Signup failed");
        setLoading(false);
        return;
      }
      localStorage.setItem("linkly_token", data.token);
      localStorage.setItem("linkly_user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Left Side: Sign Up Form */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24">
        {/* Top Brand */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-extrabold tracking-tight text-[#171717]">
              Linkly
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <Link2 className="w-4 h-4" strokeWidth={2.5} />
            </div>
          </Link>
          <Link
            href="/login"
            className="text-sm font-semibold text-[#6D5EF5] hover:underline"
          >
            Log in
          </Link>
        </div>

        {/* Center Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md mx-auto my-10"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] mb-2">
            Create your Linkly
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mb-7">
            Claim your custom link and connect it with an NFC card anytime.
          </p>

          {/* Social Sign Up */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-sm font-semibold text-[#171717] transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-sm font-semibold text-[#171717] transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
              </svg>
              <span>Apple</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-gray-200 w-full" />
            <span className="bg-white px-3 text-xs font-semibold text-gray-400 uppercase">
              or
            </span>
            <div className="border-t border-gray-200 w-full" />
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Claim Your Handle
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-sm font-semibold text-gray-400">
                  linkly.bio/
                </span>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) =>
                    setHandle(e.target.value.toLowerCase().replace(/\s+/g, ""))
                  }
                  placeholder="yourname"
                  className="w-full pl-24 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6D5EF5]/30 outline-none text-sm text-[#171717] font-semibold transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Chen"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6D5EF5]/30 outline-none text-sm text-[#171717] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@linkly.bio"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6D5EF5]/30 outline-none text-sm text-[#171717] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full pl-11 pr-11 py-3.5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6D5EF5]/30 outline-none text-sm text-[#171717] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#171717] hover:bg-[#6D5EF5] disabled:opacity-60 text-white font-semibold text-sm shadow-lg transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <span>{loading ? "Creating account..." : "Create free account"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </motion.div>

        {/* Bottom Copyright */}
        <p className="text-xs text-gray-400">
          By signing up, you agree to Linkly&apos;s Terms &amp; Privacy Policy.
        </p>
      </div>

      {/* Right Side: Live Handle & NFC Card Preview */}
      <div className="hidden lg:flex lg:col-span-6 bg-linear-to-br from-[#171717] via-[#1E1E24] to-[#2A2438] text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#6D5EF5]/25 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2 text-xs font-bold text-[#A78BFA] bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full w-fit">
          <CheckCircle2 className="w-4 h-4" />
          <span>Free Forever Plan</span>
        </div>

        {/* Center Live Preview */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto">
          <div className="w-80 rounded-3xl bg-linear-to-br from-[#2B263B] via-[#17171C] to-[#0E0E11] border border-white/15 p-6 shadow-2xl mb-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-base font-extrabold">
                Linkly<span className="text-[#A78BFA]">.</span> NFC
              </span>
              <Wifi className="w-5 h-5 text-[#A78BFA] rotate-90" />
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
              Your Live URL
            </p>
            <p className="text-lg font-bold text-white truncate">
              linkly.bio/{handle || "yourname"}
            </p>
          </div>

          <p className="text-sm text-gray-300 text-center max-w-sm">
            Start with your free digital profile today. Pair it with an NFC
            Business Card whenever you&apos;re ready.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-gray-400">
          <span>✓ Unlimited links</span>
          <span>✓ Custom themes</span>
          <span>✓ QR code included</span>
        </div>
      </div>
    </div>
  );
}
