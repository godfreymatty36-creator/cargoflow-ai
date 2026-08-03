"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Star, Phone, Truck, Plus, Smartphone } from "lucide-react";
import StatusPill from "@/components/StatusPill";
import { drivers, driverStatusStyles } from "@/lib/mockData";

const FILTERS = ["All", "On Route", "Available", "On Break", "Off Duty"];

export default function DriversPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return drivers.filter((d) => {
      const matchesFilter = filter === "All" || d.status === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || d.name.toLowerCase().includes(q) || d.vehicle.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
        <div className="flex items-center gap-2 h-11 px-3.5 rounded-xl bg-white border border-line text-sm text-navy-500 flex-1 max-w-md">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search driver or vehicle…"
            className="bg-transparent outline-none flex-1 text-navy-800 placeholder:text-navy-400"
          />
        </div>
        <Link
          href="/driver"
          target="_blank"
          className="h-11 px-4 rounded-xl border border-line bg-white text-sm font-medium text-navy-700 flex items-center gap-2 hover:bg-mist transition-colors"
        >
          <Smartphone size={15} />
          Preview driver app
        </Link>
        <button className="lg:ml-auto h-11 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium flex items-center gap-2 transition-colors">
          <Plus size={15} />
          Add driver
        </button>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
        {filtered.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
            className="bg-white rounded-2xl border border-line shadow-soft p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-[13px] font-semibold shrink-0">
                  {d.initials}
                </div>
                <div>
                  <p className="font-medium text-navy-900 text-[14.5px]">{d.name}</p>
                  <p className="text-[12px] text-navy-400 flex items-center gap-1 mt-0.5">
                    <Star size={11} className="fill-amber-400 text-amber-400" />
                    {d.rating} · {d.deliveries} deliveries
                  </p>
                </div>
              </div>
              <StatusPill status={d.status} styles={driverStatusStyles} />
            </div>

            <div className="mt-4 pt-4 border-t border-line space-y-2 text-[13px]">
              <div className="flex items-center gap-2 text-navy-500">
                <Truck size={14} className="text-navy-400" />
                {d.vehicle}
              </div>
              <div className="flex items-center gap-2 text-navy-500">
                <Phone size={14} className="text-navy-400" />
                {d.phone}
              </div>
              {d.route !== "—" && (
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[12px] font-medium">
                    Currently: {d.route}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
