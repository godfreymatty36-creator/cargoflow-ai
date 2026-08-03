"use client";

import { useMemo } from "react";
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
} from "recharts";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Info,
  Bot,
  Truck,
} from "lucide-react";
import KpiCard from "@/components/KpiCard";
import StatusPill from "@/components/StatusPill";
import { useAppData } from "@/lib/AppDataContext";
import {
  executiveStats as executiveStatsTemplate,
  revenueTrend as revenueTrendSeed,
  shipmentStatusBreakdown as statusBreakdownSeed,
  statusStyles,
  driverActivityFeed,
} from "@/lib/mockData";

const activityStatusStyles = {
  "On Route": { bg: "bg-navy-50", text: "text-navy-700", dot: "bg-navy-500" },
  "Delivered": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Delayed": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
};

const notifIcon = { success: CheckCircle2, warning: AlertTriangle, info: Info, ai: Bot };
const notifColor = {
  success: "text-emerald-600 bg-emerald-50",
  warning: "text-amber-600 bg-amber-50",
  info: "text-navy-600 bg-navy-50",
  ai: "text-purple-600 bg-purple-50",
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-navy-900 text-white rounded-xl px-3.5 py-2.5 shadow-panel text-[12px]">
      <p className="font-medium text-navy-200 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.payload?.color }} />
          {p.name}: <span className="font-semibold">{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
        </p>
      ))}
    </div>
  );
}

function formatNaira(n) {
  return `₦${n.toLocaleString("en-US")}`;
}

export default function ExecutiveDashboardPage() {
  const { orders, notifications, stats, latestOrderId } = useAppData();

  const executiveStats = useMemo(() => {
    const overrides = {
      "today-orders": stats.todayOrders,
      "pending-pickup": stats.pendingPickup,
      "in-transit": stats.inTransit,
      "delivered-today": stats.deliveredToday,
      "revenue-today": formatNaira(stats.revenueToday),
    };
    return executiveStatsTemplate.map((k) =>
      overrides[k.id] !== undefined ? { ...k, value: overrides[k.id] } : k
    );
  }, [stats]);

  const shipmentStatusBreakdown = useMemo(() => {
    const overrides = {
      "In Transit": stats.inTransit,
      "Delivered": stats.deliveredToday,
      "Pending Pickup": stats.pendingPickup,
    };
    return statusBreakdownSeed.map((s) =>
      overrides[s.name] !== undefined ? { ...s, value: overrides[s.name] } : s
    );
  }, [stats]);

  const revenueTrend = useMemo(() => {
    const clone = revenueTrendSeed.map((d) => ({ ...d }));
    clone[clone.length - 1].revenue = +(stats.revenueToday / 1_000_000).toFixed(2);
    return clone;
  }, [stats.revenueToday]);

  const recentOrders = orders.slice(0, 6);
  const totalShipments = shipmentStatusBreakdown.reduce((sum, s) => sum + s.value, 0);

  return (
    <div className="space-y-6 lg:space-y-7">
      {/* Stat row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5">
        {executiveStats.map((k, i) => (
          <KpiCard key={`${k.id}-${k.value}`} {...k} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Revenue trend */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-navy-900">Revenue trend</h3>
              <p className="text-[12px] text-navy-400 mt-0.5">Last 7 days, ₦ millions</p>
            </div>
            <span className="text-[12px] font-semibold px-2 py-1 rounded-md text-emerald-700 bg-emerald-50">
              +14.2% today
            </span>
          </div>
          <div className="h-[240px] mt-4 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0FA968" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#0FA968" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#E4E9F2" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#5A70A8" }} />
                <YAxis hide />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (₦M)"
                  stroke="#0FA968"
                  strokeWidth={2.4}
                  fill="url(#revGrad)"
                  isAnimationActive
                  animationDuration={700}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Shipment status donut */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <h3 className="font-display font-semibold text-navy-900">Shipment status</h3>
          <p className="text-[12px] text-navy-400 mt-0.5">{totalShipments} shipments live</p>
          <div className="h-[170px] mt-1 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={shipmentStatusBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={74}
                  paddingAngle={3}
                  strokeWidth={0}
                  isAnimationActive
                  animationDuration={700}
                >
                  {shipmentStatusBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="font-display text-xl font-semibold text-navy-900">{totalShipments}</p>
              <p className="text-[11px] text-navy-400">total</p>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {shipmentStatusBreakdown.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-2 text-navy-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-medium text-navy-900">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Recent orders */}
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
                  <th className="text-left font-medium py-2.5 px-3 hidden md:table-cell">Value</th>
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
                        <td className="py-3 px-5 lg:px-6 font-mono text-[12.5px] text-navy-700 whitespace-nowrap">{o.id}</td>
                        <td className="py-3 px-3 text-navy-800 font-medium max-w-[160px] truncate">{o.customer}</td>
                        <td className="py-3 px-3 text-navy-500 hidden sm:table-cell whitespace-nowrap">
                          {o.origin} → {o.destination}
                        </td>
                        <td className="py-3 px-3 text-navy-800 font-medium hidden md:table-cell whitespace-nowrap">{o.value}</td>
                        <td className="py-3 px-3 whitespace-nowrap">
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

        {/* Driver activity */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-navy-900">Driver activity</h3>
            <Truck size={16} className="text-navy-300" />
          </div>
          <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
            {driverActivityFeed.map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-[11px] font-semibold shrink-0">
                  {a.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-medium text-navy-800 truncate">{a.driver}</p>
                    <StatusPill status={a.status} styles={activityStatusStyles} />
                  </div>
                  <p className="text-[12.5px] text-navy-500 mt-0.5 leading-snug">{a.action}</p>
                  <p className="text-[11.5px] text-navy-400 mt-0.5">{a.route} · {a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
      >
        <h3 className="font-display font-semibold text-navy-900">Recent notifications</h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
          <AnimatePresence initial={false}>
            {notifications.map((n) => {
              const Icon = notifIcon[n.type];
              return (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, y: -12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-xl border border-line p-4 hover:border-navy-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${notifColor[n.type]}`}>
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-navy-900">{n.title}</p>
                      <p className="text-[12.5px] text-navy-500 mt-1 leading-relaxed">{n.body}</p>
                      <p className="text-[11.5px] text-navy-400 mt-2">{n.time}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
