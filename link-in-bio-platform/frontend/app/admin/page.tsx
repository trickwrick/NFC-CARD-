"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";
import {
  Link2,
  Users,
  CreditCard,
  Activity,
  Package,
  Search,
  Plus,
  ExternalLink,
  ShieldCheck,
  LogOut,
  BarChart3,
  LayoutDashboard,
  Lock,
  Mail,
  ArrowRight,
} from "lucide-react";

interface NfcInventoryItem {
  uid: string;
  product: string;
  assignedTo: string;
  taps: number;
  active: boolean;
}

const initialCards: NfcInventoryItem[] = [
  {
    uid: "NFC-8841-MAYA",
    product: "Matte Black Card",
    assignedTo: "maya",
    taps: 142,
    active: true,
  },
  {
    uid: "NFC-8842-ALEX",
    product: "Purple Gradient Card",
    assignedTo: "alex",
    taps: 98,
    active: true,
  },
  {
    uid: "NFC-8843-LUNA",
    product: "Smart Tag",
    assignedTo: "luna",
    taps: 54,
    active: false,
  },
];

interface RegisteredUser {
  _id: string;
  name: string;
  handle: string;
  email: string;
  isActive?: boolean;
  createdAt: string;
}

const initialOrders = [
  {
    id: "#ORD-1042",
    customer: "Rohan Sharma",
    item: "Matte Black NFC Card",
    status: "Shipped",
    amount: "$29",
  },
  {
    id: "#ORD-1041",
    customer: "Priya Verma",
    item: "Custom Branded NFC Pack (5x)",
    status: "Printing",
    amount: "$99",
  },
  {
    id: "#ORD-1040",
    customer: "Alex Studio",
    item: "NFC Smart Tag",
    status: "Delivered",
    amount: "$19",
  },
];

const weeklyAnalytics = [
  { day: "Mon", views: 420, taps: 110 },
  { day: "Tue", views: 580, taps: 145 },
  { day: "Wed", views: 510, taps: 132 },
  { day: "Thu", views: 740, taps: 198 },
  { day: "Fri", views: 890, taps: 240 },
  { day: "Sat", views: 670, taps: 185 },
  { day: "Sun", views: 960, taps: 275 },
];

type TabKey = "overview" | "users" | "cards" | "orders";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("admin@linkly.bio");
  const [password, setPassword] = useState("admin123");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [users, setUsers] = useState<RegisteredUser[]>([]);
  const [orders, setOrders] = useState(initialOrders);
  const [cards, setCards] = useState<NfcInventoryItem[]>(initialCards);

  const fetchUsers = () => {
    fetch(`${API_URL}/api/auth/users`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setUsers(data);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchUsers();
  }, [isAuthenticated]);

  const cycleOrderStatus = (id: string) => {
    const flow = ["Printing", "Shipped", "Delivered"];
    setOrders(
      orders.map((o) => {
        if (o.id !== id) return o;
        const next = flow[(flow.indexOf(o.status) + 1) % flow.length];
        return { ...o, status: next };
      })
    );
  };
  const [search, setSearch] = useState("");
  const [newUid, setNewUid] = useState("");
  const [newHandle, setNewHandle] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      setLoginError("");
      setIsAuthenticated(true);
    } else {
      setLoginError("Please enter admin email and password.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const toggleUser = async (id: string) => {
    setUsers(
      users.map((u) =>
        u._id === id ? { ...u, isActive: !(u.isActive ?? true) } : u
      )
    );
    await fetch(`${API_URL}/api/auth/users/${id}/toggle`, {
      method: "PATCH",
    }).catch(() => {});
  };

  const toggleCard = (uid: string) => {
    setCards(
      cards.map((c) => (c.uid === uid ? { ...c, active: !c.active } : c))
    );
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUid.trim() || !newHandle.trim()) return;
    setCards([
      {
        uid: newUid.trim().toUpperCase(),
        product: "Matte Black Card",
        assignedTo: newHandle.trim().toLowerCase(),
        taps: 0,
        active: true,
      },
      ...cards,
    ]);
    setNewUid("");
    setNewHandle("");
  };

  const filteredCards = cards.filter(
    (c) =>
      c.uid.toLowerCase().includes(search.toLowerCase()) ||
      c.assignedTo.toLowerCase().includes(search.toLowerCase())
  );

  // Admin Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200/80 shadow-xl p-8 sm:p-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl font-extrabold tracking-tight text-[#171717]">
              Linkly
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white">
              <Link2 className="w-4 h-4" strokeWidth={2.5} />
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold">
              Admin
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-center text-[#171717] mb-1">
            Admin Portal Login
          </h1>
          <p className="text-xs text-gray-500 text-center mb-7">
            Sign in to manage NFC cards, analytics, users, and orders.
          </p>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#171717] hover:bg-[#6D5EF5] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Sign in to Admin</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-gray-500 hover:text-[#6D5EF5]"
            >
              ← Back to Linkly Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#171717]">
      {/* Fixed Sidebar */}
      <aside className="w-full lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-200/80 p-5 flex flex-col justify-between z-30">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <span className="text-xl font-extrabold tracking-tight">
              Linkly
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white">
              <Link2 className="w-4 h-4" strokeWidth={2.5} />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-[10px] font-bold">
              <ShieldCheck className="w-3 h-3" />
              Admin
            </span>
          </div>

          <nav className="flex lg:flex-col gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                activeTab === "overview"
                  ? "bg-[#6D5EF5] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview &amp; Analytics</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                activeTab === "users"
                  ? "bg-[#6D5EF5] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Users ({users.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("cards")}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                activeTab === "cards"
                  ? "bg-[#6D5EF5] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>NFC Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                activeTab === "orders"
                  ? "bg-[#6D5EF5] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Orders</span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:block pt-6 border-t border-gray-100 space-y-2">
          <Link
            href="/"
            className="block px-4 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-100"
          >
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content (offset for fixed sidebar) */}
      <main className="lg:pl-64">
        <div className="p-6 lg:p-10 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">
              {activeTab === "overview" && "Dashboard & Analytics"}
              {activeTab === "cards" && "NFC Card Inventory"}
              {activeTab === "orders" && "NFC Product Orders"}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Logged in as {email}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log out</span>
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500">
                Total Users
              </span>
              <Users className="w-4 h-4 text-[#6D5EF5]" />
            </div>
            <p className="text-3xl font-extrabold">{users.length || 1420}</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">
              +18% this month
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200/80 p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500">
                Active NFC Cards
              </span>
              <CreditCard className="w-4 h-4 text-[#6D5EF5]" />
            </div>
            <p className="text-3xl font-extrabold">{cards.length}</p>
            <p className="text-xs text-gray-500 mt-1">Live &amp; linked</p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200/80 p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500">
                Total NFC Taps
              </span>
              <Activity className="w-4 h-4 text-[#6D5EF5]" />
            </div>
            <p className="text-3xl font-extrabold text-[#6D5EF5]">12,940</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">
              +340 today
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200/80 p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500">
                Pending Orders
              </span>
              <Package className="w-4 h-4 text-[#FFB4A2]" />
            </div>
            <p className="text-3xl font-extrabold">{initialOrders.length}</p>
            <p className="text-xs text-gray-500 mt-1">Ready for fulfillment</p>
          </div>
        </div>

        {/* Analytics Graph Section (Overview Tab) */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* SVG Area / Line Graph */}
            <div className="xl:col-span-8 bg-white rounded-3xl border border-gray-200/80 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-base font-bold flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#6D5EF5]" />
                    <span>Weekly Profile Views &amp; NFC Taps</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Real-time 7-day growth curve
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6D5EF5]" />
                    Views (4,770)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFB4A2]" />
                    NFC Taps (1,285)
                  </span>
                </div>
              </div>

              {/* Smooth SVG Area Graph */}
              <div className="relative h-56 w-full">
                <svg
                  viewBox="0 0 700 200"
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6D5EF5" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#6D5EF5" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="tapsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFB4A2" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#FFB4A2" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  {[40, 80, 120, 160].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="700"
                      y2={y}
                      stroke="#F1F5F9"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Views Area & Line */}
                  <path
                    d="M0,130 C90,110 140,85 210,95 C280,105 350,55 420,40 C490,25 560,65 630,35 L700,20 L700,190 L0,190 Z"
                    fill="url(#viewsGrad)"
                  />
                  <path
                    d="M0,130 C90,110 140,85 210,95 C280,105 350,55 420,40 C490,25 560,65 630,35 L700,20"
                    fill="none"
                    stroke="#6D5EF5"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* NFC Taps Area & Line */}
                  <path
                    d="M0,165 C90,155 140,145 210,150 C280,155 350,130 420,115 C490,100 560,125 630,105 L700,90 L700,190 L0,190 Z"
                    fill="url(#tapsGrad)"
                  />
                  <path
                    d="M0,165 C90,155 140,145 210,150 C280,155 350,130 420,115 C490,100 560,125 630,105 L700,90"
                    fill="none"
                    stroke="#FFB4A2"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>

                {/* X-Axis Days */}
                <div className="flex justify-between text-[11px] font-semibold text-gray-400 mt-2 px-1">
                  {weeklyAnalytics.map((item) => (
                    <span key={item.day}>{item.day}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Traffic Source Breakdown */}
            <div className="xl:col-span-4 bg-white rounded-3xl border border-gray-200/80 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold mb-1">Traffic Sources</h2>
                <p className="text-xs text-gray-500 mb-6">
                  How visitors open Linkly profiles
                </p>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span>NFC Card Taps</span>
                      <span className="text-[#6D5EF5]">54%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full w-[54%] rounded-full bg-[#6D5EF5]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span>Direct Bio Link</span>
                      <span className="text-[#E06D53]">31%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full w-[31%] rounded-full bg-[#FFB4A2]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span>QR Code Scans</span>
                      <span className="text-emerald-600">15%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full w-[15%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500">Top Device</span>
                <span className="font-bold text-[#171717]">iPhone (62%)</span>
              </div>
            </div>
          </div>
        )}

        {/* NFC Cards Section */}
        {(activeTab === "overview" || activeTab === "cards") && (
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-bold">NFC Card Management</h2>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search UID or handle..."
                  className="pl-10 pr-4 py-2 rounded-full border border-gray-200 text-xs outline-none focus:ring-2 focus:ring-[#6D5EF5]/30"
                />
              </div>
            </div>

            <form
              onSubmit={handleAddCard}
              className="flex flex-col sm:flex-row gap-3 bg-[#FAFAFC] p-4 rounded-2xl border border-gray-100"
            >
              <input
                type="text"
                value={newUid}
                onChange={(e) => setNewUid(e.target.value)}
                placeholder="Card UID (e.g. NFC-8844-SAM)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs outline-none"
              />
              <input
                type="text"
                value={newHandle}
                onChange={(e) => setNewHandle(e.target.value)}
                placeholder="Assign to handle (e.g. sam)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#6D5EF5] hover:bg-[#5B4CE0] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Register Card</span>
              </button>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 uppercase">
                    <th className="py-3 font-semibold">Card UID</th>
                    <th className="py-3 font-semibold">Product</th>
                    <th className="py-3 font-semibold">Profile</th>
                    <th className="py-3 font-semibold">Taps</th>
                    <th className="py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredCards.map((card) => (
                    <tr key={card.uid}>
                      <td className="py-3.5 font-bold">{card.uid}</td>
                      <td className="py-3.5 text-gray-600">{card.product}</td>
                      <td className="py-3.5">
                        <Link
                          href={`/${card.assignedTo}`}
                          className="inline-flex items-center gap-1 text-[#6D5EF5] font-semibold hover:underline"
                        >
                          @{card.assignedTo}
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </td>
                      <td className="py-3.5 font-semibold">{card.taps}</td>
                      <td className="py-3.5">
                        <button
                          type="button"
                          onClick={() => toggleCard(card.uid)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                            card.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {card.active ? "Active" : "Inactive"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Registered Users (Live from MongoDB) */}
        {(activeTab === "overview" || activeTab === "users") && (
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Registered Users ({users.length})
              </h2>
              <button
                type="button"
                onClick={fetchUsers}
                className="px-3.5 py-1.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold hover:bg-[#EDE9FE] cursor-pointer"
              >
                Refresh
              </button>
            </div>
            {users.length === 0 ? (
              <p className="text-xs text-gray-500">
                No users loaded yet. Sign up on /signup to see live records
                here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 text-gray-400 uppercase">
                      <th className="py-2.5 font-semibold">Name</th>
                      <th className="py-2.5 font-semibold">Handle</th>
                      <th className="py-2.5 font-semibold">Email</th>
                      <th className="py-2.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map((u) => {
                      const active = u.isActive ?? true;
                      return (
                        <tr key={u._id}>
                          <td className="py-3 font-bold">{u.name}</td>
                          <td className="py-3 text-[#6D5EF5] font-semibold">
                            @{u.handle}
                          </td>
                          <td className="py-3 text-gray-600">{u.email}</td>
                          <td className="py-3">
                            <button
                              type="button"
                              onClick={() => toggleUser(u._id)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                                active
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              {active ? "Active" : "Deactive"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Orders Section */}
        {(activeTab === "overview" || activeTab === "orders") && (
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 space-y-4">
            <h2 className="text-lg font-bold">Recent NFC Orders</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl bg-[#FAFAFC] border border-gray-100 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold">{order.customer}</p>
                    <p className="text-[11px] text-gray-500">{order.item}</p>
                    <button
                      type="button"
                      onClick={() => cycleOrderStatus(order.id)}
                      className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#6D5EF5] text-[10px] font-bold cursor-pointer"
                    >
                      {order.status}
                    </button>
                  </div>
                  <span className="text-sm font-extrabold">{order.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </main>
    </div>
  );
}
