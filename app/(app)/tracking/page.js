"use client";

import { motion } from "framer-motion";
import { Truck, MapPin, Clock, Package, CheckCircle2, Circle, ChevronDown } from "lucide-react";
import RouteFlow from "@/components/RouteFlow";
import StatusPill from "@/components/StatusPill";
import { useAppData } from "@/lib/AppDataContext";
import { trackedShipment, statusStyles } from "@/lib/mockData";

export default function TrackingPage() {
  const { orders, timelineLog } = useAppData();
  const base = trackedShipment;
  const liveOrder = orders.find((o) => o.id === base.id);
  const status = liveOrder?.status || base.status;
  const isDelivered = status === "Delivered";
  const isFailed = status === "Failed Delivery";
  const progress = isDelivered ? 100 : base.progress;
  const liveEvents = timelineLog[base.id] || [];
  const timeline = [...base.timeline, ...liveEvents];

  const s = { ...base, status, progress };

  return (
    <div className="space-y-5 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button className="h-11 pl-4 pr-3 rounded-xl bg-white border border-line text-sm font-medium text-navy-800 flex items-center gap-2.5 w-full sm:w-auto">
          <Package size={15} className="text-navy-400" />
          <span className="font-mono">{s.id}</span>
          <span className="text-navy-300">·</span>
          <span className="text-navy-500">{s.customer}</span>
          <ChevronDown size={15} className="text-navy-400 ml-1" />
        </button>
        <div className="sm:ml-auto">
          <StatusPill status={s.status} styles={statusStyles} />
        </div>
      </div>

      {isFailed && liveEvents.length > 0 && (
        <div className="rounded-xl bg-rose-50 border border-rose-100 p-4 text-[13px] text-rose-700">
          {liveEvents[liveEvents.length - 1].label}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
        {/* Live map panel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="xl:col-span-2 relative overflow-hidden rounded-2xl bg-navy-900 text-white p-6 lg:p-8 min-h-[420px] flex flex-col"
        >
          <div className="absolute inset-0 bg-grid-fade" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[12px] text-navy-300 uppercase tracking-wide font-medium">
                {s.origin} → {s.destination}
              </p>
              <p className="font-display text-xl font-semibold mt-1">
                {isDelivered ? `Delivered by ${s.driver}` : isFailed ? `Delivery attempt failed — ${s.driver}` : `On route with ${s.driver}`}
              </p>
            </div>
            {!isDelivered && !isFailed && (
              <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-emerald-400 font-medium">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                Live
              </div>
            )}
          </div>

          <div className="relative flex-1 flex items-center justify-center py-6">
            <RouteFlow className="w-full max-w-[480px] h-auto" />
          </div>

          <div className="relative grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/[0.05] border border-white/[0.07] p-3.5">
              <p className="text-[11px] text-navy-300">Progress</p>
              <p className="font-display font-semibold mt-0.5">{s.progress}%</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${s.progress}%` }} />
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-white/[0.07] p-3.5">
              <p className="text-[11px] text-navy-300">Covered</p>
              <p className="font-display font-semibold mt-0.5">{s.distanceCovered}</p>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-white/[0.07] p-3.5">
              <p className="text-[11px] text-navy-300">Remaining</p>
              <p className="font-display font-semibold mt-0.5">{isDelivered ? "0 km" : s.distanceRemaining}</p>
            </div>
          </div>
        </motion.div>

        {/* Shipment details */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
        >
          <h3 className="font-display font-semibold text-navy-900">Shipment details</h3>
          <div className="mt-4 space-y-3.5 text-[13.5px]">
            {[
              { icon: Truck, label: "Vehicle", value: s.vehicle },
              { icon: MapPin, label: "Destination", value: s.destination },
              { icon: Clock, label: "ETA", value: isDelivered ? "Delivered" : s.eta },
              { icon: Package, label: "Weight", value: s.weight },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-navy-400">
                  <row.icon size={14} />
                  {row.label}
                </span>
                <span className="font-medium text-navy-800">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-line">
            <h4 className="text-[13px] font-semibold text-navy-900 mb-4">Route timeline</h4>
            <ol className="space-y-4">
              {timeline.map((step, i) => (
                <li key={`${step.label}-${i}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    {step.done ? (
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    ) : step.active ? (
                      <span className="relative flex h-4 w-4 items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                      </span>
                    ) : (
                      <Circle size={16} className="text-line" />
                    )}
                    {i < timeline.length - 1 && (
                      <span className={`w-px flex-1 mt-1 ${step.done ? "bg-emerald-200" : "bg-line"}`} />
                    )}
                  </div>
                  <div className="pb-1">
                    <p className={`text-[13px] leading-tight ${step.active ? "font-semibold text-navy-900" : "text-navy-700"}`}>
                      {step.label}
                    </p>
                    <p className="text-[11.5px] text-navy-400 mt-0.5">{step.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
