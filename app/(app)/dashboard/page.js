"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { Sparkles, ArrowRight, Bot, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { useAppData } from "@/lib/AppDataContext";
import {
  kpis as kpiTemplate,
  shipmentVolume,
  routePerformance,
  fleetSplit,
  statusStyles,
  aiInsights,
} from "@/lib/mockData";

const activityIcon = {
  ai: Bot,
  success: CheckCircle2,
  warning: AlertTriangle,
  info: Info,
};

const activityColor = {
  ai: "text-emerald-600 bg-emerald-50",
  success: "text-emerald-600 bg-emerald-50",
  warning: "text-amber-600 bg-amber-50",
  info: "text-navy-600 bg-navy-50",
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-navy-900 text-white rounded-xl px-3.5 py-2.5 shadow-panel text-[12px]">
      <p className="font-medium text-navy-200 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          {p.name}: <span className="font-semibold">{p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { orders, notifications, stats, latestOrderId } = useAppData();
  const recentOrders = orders.slice(0, 5);

  const kpis = kpiTemplate.map((k) =>
    k.id === "active-shipments" ? { ...k, value: stats.activeShipments } : k
  );

  return (
    <div className="space-y-6 lg:space-y-7">
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {kpis.map((k, i) => (
          <KpiCard key={`${k.id}-${k.value}`} {...k} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Volume chart */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-display font-semibold text-navy-900">Shipment volume</h3>
              <p className="text-[12px] text-navy-400 mt-0.5">Monthly booked vs. delivered</p>
            </div>
            <div className="flex items-center gap-4 text-[12px] text-navy-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-navy-600" /> Booked
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Delivered
              </span>
            </div>
          </div>
          <div className="h-[260px] mt-4 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={shipmentVolume} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#152452" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#152452" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="delGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0FA968" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#0FA968" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#E4E9F2" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#5A70A8" }}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="volume"
                  name="Booked"
                  stroke="#152452"
                  strokeWidth={2.2}
                  fill="url(#volGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="delivered"
                  name="Delivered"
                  stroke="#0FA968"
                  strokeWidth={2.2}
                  fill="url(#delGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Fleet split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <h3 className="font-display font-semibold text-navy-900">Fleet composition</h3>
          <p className="text-[12px] text-navy-400 mt-0.5">By vehicle type</p>
          <div className="h-[180px] mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetSplit}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {fleetSplit.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {fleetSplit.map((f) => (
              <div key={f.name} className="flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-2 text-navy-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: f.color }} />
                  {f.name}
                </span>
                <span className="font-medium text-navy-900">{f.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Recent orders table */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-line shadow-soft"
        >
          <div className="flex items-center justify-between p-5 lg:p-6 pb-4">
            <h3 className="font-display font-semibold text-navy-900">Recent orders</h3>
            <a href="/orders" className="text-[13px] font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[12px] text-navy-400 border-y border-line">
                  <th className="text-left font-medium py-2.5 px-5 lg:px-6">Order</th>
                  <th className="text-left font-medium py-2.5 px-3">Customer</th>
                  <th className="text-left font-medium py-2.5 px-3 hidden sm:table-cell">Route</th>
                  <th className="text-left font-medium py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {recentOrders.map((o) => {
                    const isNew = o.id === latestOrderId;
                    return (
                      <motion.tr
                        key={o.id}
                        layout
                        initial={isNew ? { opacity: 0, y: -12 } : false}
                        animate={{
                          opacity: 1,
                          y: 0,
                          backgroundColor: isNew
                            ? ["rgba(15,169,104,0.16)", "rgba(15,169,104,0)"]
                            : "rgba(15,169,104,0)",
                        }}
                        transition={{ duration: isNew ? 1.8 : 0.3 }}
                        className="border-b border-line last:border-0 hover:bg-mist/60"
                      >
                        <td className="py-3 px-5 lg:px-6 font-mono text-[12.5px] text-navy-700">{o.id}</td>
                        <td className="py-3 px-3 text-navy-800 font-medium max-w-[160px] truncate">{o.customer}</td>
                        <td className="py-3 px-3 text-navy-500 hidden sm:table-cell whitespace-nowrap">
                          {o.origin} → {o.destination}
                        </td>
                        <td className="py-3 px-3">
                          <StatusPill status={o.status} styles={statusStyles} />
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* AI insights */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="bg-navy-900 rounded-2xl p-5 lg:p-6 text-white relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-emerald-500/10 blur-2xl" />
          <div className="flex items-center gap-2 mb-4 relative">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <Sparkles size={14} />
            </div>
            <h3 className="font-display font-semibold text-[15px]">AI insights</h3>
          </div>
          <div className="space-y-3.5 relative">
            {aiInsights.map((insight) => (
              <div key={insight.id} className="rounded-xl bg-white/[0.05] border border-white/[0.07] p-3.5">
                <p className="text-[13px] font-medium text-white">{insight.title}</p>
                <p className="text-[12.5px] text-navy-200 mt-1 leading-relaxed">{insight.body}</p>
                <button className="mt-2.5 text-[12px] font-medium text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                  {insight.action} <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Route performance */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <h3 className="font-display font-semibold text-navy-900">Top routes</h3>
          <p className="text-[12px] text-navy-400 mt-0.5">Volume &amp; on-time rate this month</p>
          <div className="h-[240px] mt-4 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routePerformance} margin={{ top: 10, right: 12, left: 0, bottom: 0 }} barSize={28}>
                <CartesianGrid vertical={false} stroke="#E4E9F2" />
                <XAxis
                  dataKey="route"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#5A70A8" }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={50}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "#EEF2F9" }} />
                <Bar dataKey="volume" name="Volume" fill="#0B1E42" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Activity feed */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <h3 className="font-display font-semibold text-navy-900">Live activity</h3>
          <div className="mt-4 space-y-4 max-h-[320px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {notifications.map((a) => {
                const Icon = activityIcon[a.type];
                return (
                  <motion.div
                    key={a.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex gap-3"
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${activityColor[a.type]}`}>
                      <Icon size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] text-navy-700 leading-snug">
                        <span className="font-medium text-navy-900">{a.title}</span>{" "}
                        {a.body}
                      </p>
                      <p className="text-[11.5px] text-navy-400 mt-0.5">{a.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
