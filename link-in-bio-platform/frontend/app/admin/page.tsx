"use client";

import { useState } from "react";
import Link from "next/link";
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

const recentOrders = [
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

export default function AdminPage() {
  const [cards, setCards] = useState<NfcInventoryItem[]>(initialCards);
  const [search, setSearch] = useState("");
  const [newUid, setNewUid] = useState("");
  const [newHandle, setNewHandle] = useState("");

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

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#171717]">
      {/* Top Admin Header */}
      <header className="bg-white border-b border-gray-200/80 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight">
                Linkly
              </span>
              <div className="w-7 h-7 rounded-lg bg-[#6D5EF5] flex items-center justify-center text-white">
                <Link2 className="w-4 h-4" strokeWidth={2.5} />
              </div>
            </Link>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-gray-600 hover:text-[#6D5EF5]"
            >
              User Dashboard
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#6D5EF5] transition-colors"
            >
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500">
                Total Users
              </span>
              <Users className="w-4 h-4 text-[#6D5EF5]" />
            </div>
            <p className="text-3xl font-extrabold">1,420</p>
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
            <p className="text-3xl font-extrabold">384</p>
            <p className="text-xs text-gray-500 mt-1">Across 3 product types</p>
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
            <p className="text-3xl font-extrabold">14</p>
            <p className="text-xs text-gray-500 mt-1">Ready for printing</p>
          </div>
        </div>

        {/* Register NFC Card + Inventory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200/80 p-6 space-y-5">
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

            {/* Quick Register Form */}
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

            {/* Table */}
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

          {/* Recent NFC Orders */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-200/80 p-6 space-y-4">
            <h2 className="text-lg font-bold">Recent NFC Orders</h2>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl bg-[#FAFAFC] border border-gray-100 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold">{order.customer}</p>
                    <p className="text-[11px] text-gray-500">{order.item}</p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-[#F5F3FF] text-[#6D5EF5] text-[10px] font-bold">
                      {order.status}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold">{order.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
