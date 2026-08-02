"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Building2 } from "lucide-react";
import { customers } from "@/lib/mockData";

const tierStyles = {
  Platinum: "bg-navy-50 text-navy-700",
  Gold: "bg-amber-50 text-amber-700",
  Silver: "bg-slate-100 text-slate-600",
};

export default function CustomersPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.contact.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
        <div className="flex items-center gap-2 h-11 px-3.5 rounded-xl bg-white border border-line text-sm text-navy-500 flex-1 max-w-md">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer or contact…"
            className="bg-transparent outline-none flex-1 text-navy-800 placeholder:text-navy-400"
          />
        </div>
        <button className="lg:ml-auto h-11 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium flex items-center gap-2 transition-colors">
          <Plus size={15} />
          Add customer
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl border border-line shadow-soft overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[820px]">
            <thead>
              <tr className="text-[12px] text-navy-400 border-b border-line bg-mist/50">
                <th className="text-left font-medium py-3 px-5">Customer</th>
                <th className="text-left font-medium py-3 px-3">Contact</th>
                <th className="text-left font-medium py-3 px-3">Type</th>
                <th className="text-left font-medium py-3 px-3">Shipments</th>
                <th className="text-left font-medium py-3 px-3">Lifetime value</th>
                <th className="text-left font-medium py-3 px-3">Last order</th>
                <th className="text-left font-medium py-3 px-5">Tier</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0 hover:bg-mist/60 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center shrink-0">
                        <Building2 size={15} />
                      </div>
                      <span className="font-medium text-navy-900 whitespace-nowrap">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-navy-500 whitespace-nowrap">{c.contact}</td>
                  <td className="py-3.5 px-3 text-navy-500 whitespace-nowrap">{c.type}</td>
                  <td className="py-3.5 px-3 text-navy-600 whitespace-nowrap">{c.shipments}</td>
                  <td className="py-3.5 px-3 text-navy-800 font-medium whitespace-nowrap">{c.lifetimeValue}</td>
                  <td className="py-3.5 px-3 text-navy-500 whitespace-nowrap">{c.lastOrder}</td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${tierStyles[c.tier]}`}>
                      {c.tier}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
