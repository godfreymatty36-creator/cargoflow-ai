"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Waypoints,
  Search,
  MapPin,
  User,
  Clock,
  Package,
  AlertTriangle,
  CheckCircle2,
  Circle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import StatusPill from "@/components/StatusPill";
import TrackingMap from "@/components/TrackingMap";
import DeliveryProgressBar from "@/components/DeliveryProgressBar";
import { useAppData } from "@/lib/AppDataContext";
import { trackableShipments, statusStyles } from "@/lib/mockData";

const SAMPLE_IDS = trackableShipments.map((s) => s.id);

export default function TrackPage() {
  const { orders, timelineLog } = useAppData();
  const [query, setQuery] = useState("");
  const [shipment, setShipment] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const live = shipment
    ? (() => {
        const liveOrder = orders.find((o) => o.id === shipment.id);
        const status = liveOrder?.status || shipment.status;
        const events = timelineLog[shipment.id] || [];
        const progress = status === "Delivered" ? 100 : shipment.progress;
        const currentStageIndex = status === "Delivered" ? 4 : shipment.currentStageIndex;
        const timeline = [...shipment.timeline, ...events];
        const alert = status === "Failed Delivery" && events.length ? events[events.length - 1].label : shipment.alert;
        return { ...shipment, status, progress, currentStageIndex, timeline, alert };
      })()
    : null;

  function performSearch(rawId) {
    const id = rawId.trim().toUpperCase();
    if (!id) return;
    setLoading(true);
    setSearched(false);
    setTimeout(() => {
      const found = trackableShipments.find((s) => s.id.toUpperCase() === id);
      setShipment(found || null);
      setSearched(true);
      setLoading(false);
    }, 700);
  }

  function handleSubmit(e) {
    e.preventDefault();
    performSearch(query);
  }

  function handleSample(id) {
    setQuery(id);
    performSearch(id);
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <header className="h-20 flex items-center px-5 sm:px-8 border-b border-line bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-navy-900 text-emerald-400">
            <Waypoints size={18} />
          </div>
          <span className="font-display font-semibold text-[16px] text-navy-900">CargoFlow AI</span>
        </div>
        <Link
          href="/login"
          className="ml-auto text-[13px] font-medium text-navy-500 hover:text-navy-900 flex items-center gap-1"
        >
          Staff sign in <ArrowRight size={13} />
        </Link>
      </header>

      <main className="flex-1 px-5 sm:px-8 py-10 sm:py-14 max-w-3xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          <h1 className="font-display text-[28px] sm:text-[34px] font-semibold text-navy-900 tracking-tight">
            Track your shipment
          </h1>
          <p className="text-navy-400 mt-2 text-[14.5px]">
            Enter your tracking number to see real-time status, location, and delivery progress.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-line shadow-soft p-2 flex items-center gap-2"
        >
          <div className="flex items-center gap-2.5 flex-1 pl-3.5">
            <Search size={17} className="text-navy-400 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. CFA-10482"
              className="w-full h-11 outline-none text-[14px] text-navy-900 placeholder:text-navy-400 font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-11 px-5 rounded-xl bg-navy-900 hover:bg-navy-800 disabled:opacity-70 text-white text-[13.5px] font-medium flex items-center gap-2 transition-colors shrink-0"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} />}
            Track
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-4"
        >
          <span className="text-[12px] text-navy-400">Try:</span>
          {SAMPLE_IDS.map((id) => (
            <button
              key={id}
              onClick={() => handleSample(id)}
              className="font-mono text-[12px] px-2.5 py-1 rounded-full bg-white border border-line text-navy-600 hover:border-emerald-500 hover:text-emerald-700 transition-colors"
            >
              {id}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 flex flex-col items-center gap-3 text-navy-400"
            >
              <Loader2 size={22} className="animate-spin text-emerald-500" />
              <p className="text-[13.5px]">Looking up shipment…</p>
            </motion.div>
          )}

          {!loading && searched && !shipment && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-10 bg-white rounded-2xl border border-line shadow-soft p-10 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <AlertTriangle size={20} />
              </div>
              <p className="text-[14.5px] font-medium text-navy-800">
                We couldn't find tracking number "{query}"
              </p>
              <p className="text-[13px] text-navy-400 mt-1.5">
                Double-check the number, or try one of the samples above.
              </p>
            </motion.div>
          )}

          {!loading && live && (
            <motion.div
              key={live.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5"
            >
              {/* Summary header */}
              <div className="bg-white rounded-2xl border border-line shadow-soft p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[13px] text-navy-500">{live.id}</p>
                    <p className="font-display text-lg font-semibold text-navy-900 mt-0.5">
                      {live.customer}
                    </p>
                    <p className="text-[12.5px] text-navy-400 mt-1">{live.service}</p>
                  </div>
                  <StatusPill status={live.status} styles={statusStyles} />
                </div>

                <div className="mt-5">
                  <DeliveryProgressBar progress={live.progress} currentStageIndex={live.currentStageIndex} />
                </div>
              </div>

              {live.alert && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-2xl p-4"
                >
                  <AlertTriangle size={17} className="text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-[13px] text-amber-800 leading-relaxed">{live.alert}</p>
                </motion.div>
              )}

              {/* Key facts */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  { icon: MapPin, label: "Current location", value: live.status === "Delivered" ? "Delivered" : live.currentLocation },
                  { icon: Package, label: "Weight", value: live.weight },
                  { icon: User, label: "Driver", value: live.driver },
                  { icon: Clock, label: "ETA", value: live.status === "Delivered" ? "Delivered" : live.eta },
                ].map((f) => (
                  <div key={f.label} className="bg-white rounded-2xl border border-line shadow-soft p-4">
                    <div className="w-8 h-8 rounded-lg bg-mist text-navy-500 flex items-center justify-center mb-2.5">
                      <f.icon size={15} />
                    </div>
                    <p className="text-[11px] text-navy-400">{f.label}</p>
                    <p className="text-[13px] font-medium text-navy-900 mt-0.5 leading-snug">{f.value}</p>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <TrackingMap
                progress={live.progress}
                originLabel={live.origin}
                destLabel={live.destination}
                currentLabel={live.status === "Delivered" ? "Delivered" : live.currentLocation}
              />

              {/* Timeline */}
              <div className="bg-white rounded-2xl border border-line shadow-soft p-5 sm:p-6">
                <h3 className="font-display font-semibold text-navy-900 mb-4">Tracking history</h3>
                <ol className="space-y-4">
                  {live.timeline.map((step, i) => (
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
                        {i < live.timeline.length - 1 && (
                          <span className={`w-px flex-1 mt-1 ${step.done ? "bg-emerald-200" : "bg-line"}`} />
                        )}
                      </div>
                      <div className="pb-1">
                        <p className={`text-[13.5px] leading-tight ${step.active ? "font-semibold text-navy-900" : "text-navy-700"}`}>
                          {step.label}
                        </p>
                        <p className="text-[11.5px] text-navy-400 mt-0.5">{step.time}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="px-5 sm:px-8 py-6 text-center text-[12px] text-navy-400">
        Demo tracking page — sample data only, not connected to live GPS.
      </footer>
    </div>
  );
}
