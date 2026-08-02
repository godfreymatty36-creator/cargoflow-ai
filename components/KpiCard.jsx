"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function KpiCard({ label, value, delta, trend, sub, index = 0 }) {
  const up = trend === "up";
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
    >
      <p className="text-[13px] font-medium text-navy-400">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="font-display text-[28px] lg:text-[32px] font-semibold text-navy-900 leading-none">
          {value}
        </p>
        <span
          className={`flex items-center gap-0.5 text-[12px] font-semibold px-1.5 py-0.5 rounded-md ${
            up ? "text-emerald-700 bg-emerald-50" : "text-rose-600 bg-rose-50"
          }`}
        >
          {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {delta}
        </span>
      </div>
      <p className="mt-2 text-[12px] text-navy-400">{sub}</p>
    </motion.div>
  );
}
