"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Plus, ChevronDown, Package } from "lucide-react";
import StatusPill from "@/components/StatusPill";
import { statusStyles } from "@/lib/mockData";
import { useAppData } from "@/lib/AppDataContext";

const FILTERS = ["All", "In Transit", "Delivered", "Pending Pickup", "Delayed", "Customs Hold"];

export default function OrdersPage() {
  const { orders } = useAppData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesFilter = filter === "All" || o.status === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.destination.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [orders, query, filter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
        <div className="flex items-center gap-2 h-11 px-3.5 rounded-xl bg-white border border-line text-sm text-navy-500 flex-1 max-w-md">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order ID, customer, or destination…"
            className="bg-transparent outline-none flex-1 text-navy-800 placeholder:text-navy-400"
          />
        </div>

        <div className="flex items-center gap-2.5 lg:ml-auto">
          <button className="h-11 px-4 rounded-xl border border-line bg-white text-sm font-medium text-navy-700 flex items-center gap-2 hover:bg-mist transition-colors">
            <SlidersHorizontal size={15} />
            Filters
          </button>
          <button className="h-11 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium flex items-center gap-2 transition-colors">
            <Plus size={15} />
            New order
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 px-3.5 h-8 rounded-full text-[13px] font-medium border transition-colors ${
              filter === f
                ? "bg-navy-900 border-navy-900 text-white"
                : "bg-white border-line text-navy-500 hover:text-navy-800"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl border border-line shadow-soft overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[880px]">
            <thead>
              <tr className="text-[12px] text-navy-400 border-b border-line bg-mist/50">
                <th className="text-left font-medium py-3 px-5">Order ID</th>
                <th className="text-left font-medium py-3 px-3">Customer</th>
                <th className="text-left font-medium py-3 px-3">Route</th>
                <th className="text-left font-medium py-3 px-3">Weight</th>
                <th className="text-left font-medium py-3 px-3">Driver</th>
                <th className="text-left font-medium py-3 px-3">ETA</th>
                <th className="text-left font-medium py-3 px-3">Value</th>
                <th className="text-left font-medium py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b border-line last:border-0 hover:bg-mist/60 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-[12.5px] text-navy-700 whitespace-nowrap">{o.id}</td>
                  <td className="py-3.5 px-3 text-navy-800 font-medium whitespace-nowrap">{o.customer}</td>
                  <td className="py-3.5 px-3 text-navy-500 whitespace-nowrap">
                    {o.origin} → {o.destination}
                  </td>
                  <td className="py-3.5 px-3 text-navy-600 whitespace-nowrap">{o.weight}</td>
                  <td className="py-3.5 px-3 text-navy-600 whitespace-nowrap">{o.driver}</td>
                  <td className="py-3.5 px-3 text-navy-500 whitespace-nowrap">{o.eta}</td>
                  <td className="py-3.5 px-3 text-navy-800 font-medium whitespace-nowrap">{o.value}</td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <StatusPill status={o.status} styles={statusStyles} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-2 text-navy-400">
                      <Package size={28} />
                      <p className="text-sm">No orders match your search.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-line text-[12.5px] text-navy-400">
          <span>Showing {filtered.length} of {orders.length} orders</span>
          <button className="flex items-center gap-1 text-navy-600 font-medium hover:text-navy-900">
            Page 1 of 1 <ChevronDown size={14} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
