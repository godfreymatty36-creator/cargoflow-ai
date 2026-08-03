"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Package,
  MapPin,
  Truck,
  Clock,
  ChevronDown,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import StatusPill from "@/components/StatusPill";
import AssignmentModal from "@/components/AssignmentModal";
import { useAppData } from "@/lib/AppDataContext";
import { drivers, statusStyles } from "@/lib/mockData";

const VEHICLES = ["Van", "Truck", "Bike", "Trailer"];
const TIME_SLOTS = ["8:00 AM", "10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

const priorityStyles = {
  Standard: "bg-navy-50 text-navy-600",
  Express: "bg-amber-50 text-amber-700",
  Freight: "bg-purple-50 text-purple-700",
};

export default function DispatchPage() {
  const { orders, assignDriver } = useAppData();
  const pending = orders.filter((o) => o.status === "Pending Pickup");

  const [selections, setSelections] = useState({});
  const [modalData, setModalData] = useState(null);
  const [assigningId, setAssigningId] = useState(null);

  function getSelection(orderId) {
    return {
      driverId: "",
      vehicle: VEHICLES[0],
      pickupTime: TIME_SLOTS[0],
      ...selections[orderId],
    };
  }

  function updateSelection(orderId, patch) {
    setSelections((prev) => ({
      ...prev,
      [orderId]: { ...getSelection(orderId), ...patch },
    }));
  }

  function handleAssign(order) {
    const sel = getSelection(order.id);
    if (!sel.driverId) return;
    const driver = drivers.find((d) => d.id === sel.driverId);
    if (!driver) return;

    setAssigningId(order.id);

    // Brief pause so the button's own loading state reads before the modal takes over.
    setTimeout(() => {
      assignDriver({
        orderId: order.id,
        driverName: driver.name,
        vehicle: sel.vehicle,
        pickupTime: sel.pickupTime,
      });
      setModalData({
        driverName: driver.name,
        orderId: order.id,
        route: `${order.origin} → ${order.destination}`,
        vehicle: sel.vehicle,
        pickupTime: sel.pickupTime,
      });
      setAssigningId(null);
    }, 550);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-navy-900 text-emerald-400 flex items-center justify-center">
            <UserCheck size={17} />
          </div>
          <div>
            <p className="text-[13.5px] font-medium text-navy-900">
              {pending.length} shipment{pending.length !== 1 ? "s" : ""} awaiting dispatch
            </p>
            <p className="text-[12px] text-navy-400">Assign a driver, vehicle, and pickup window to each</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-5">
        <AnimatePresence>
          {pending.map((order) => {
            const sel = getSelection(order.id);
            const isAssigning = assigningId === order.id;
            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.35 } }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center shrink-0">
                      <Package size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[13px] text-navy-700">{order.id}</p>
                      <p className="text-[14px] font-medium text-navy-900 truncate">{order.customer}</p>
                      <p className="text-[12.5px] text-navy-400 flex items-center gap-1 mt-0.5">
                        <MapPin size={11.5} />
                        {order.origin} → {order.destination}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <StatusPill status={order.status} styles={statusStyles} />
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${priorityStyles[order.priority] || priorityStyles.Standard}`}>
                      {order.priority}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-navy-400 mb-1.5">Choose driver</label>
                    <div className="relative">
                      <select
                        value={sel.driverId}
                        onChange={(e) => updateSelection(order.id, { driverId: e.target.value })}
                        className="w-full h-10 pl-3 pr-8 rounded-xl border border-line bg-white text-[13px] text-navy-800 appearance-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
                      >
                        <option value="" disabled>
                          Select driver…
                        </option>
                        {drivers.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-navy-400 mb-1.5 flex items-center gap-1">
                      <Truck size={11} /> Vehicle
                    </label>
                    <div className="relative">
                      <select
                        value={sel.vehicle}
                        onChange={(e) => updateSelection(order.id, { vehicle: e.target.value })}
                        className="w-full h-10 pl-3 pr-8 rounded-xl border border-line bg-white text-[13px] text-navy-800 appearance-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
                      >
                        {VEHICLES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-navy-400 mb-1.5 flex items-center gap-1">
                      <Clock size={11} /> Pickup time
                    </label>
                    <div className="relative">
                      <select
                        value={sel.pickupTime}
                        onChange={(e) => updateSelection(order.id, { pickupTime: e.target.value })}
                        className="w-full h-10 pl-3 pr-8 rounded-xl border border-line bg-white text-[13px] text-navy-800 appearance-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
                      >
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleAssign(order)}
                    disabled={!sel.driverId || isAssigning}
                    className="h-10 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13px] font-medium flex items-center gap-2 transition-colors"
                  >
                    {isAssigning ? (
                      <>
                        <motion.span
                          className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                        />
                        Assigning…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={15} />
                        Assign Driver
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {pending.length === 0 && (
        <div className="bg-white rounded-2xl border border-line shadow-soft p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 size={22} />
          </div>
          <p className="text-[14px] font-medium text-navy-800">All shipments dispatched</p>
          <p className="text-[13px] text-navy-400 mt-1">
            Nothing is waiting on a driver right now — nice work.
          </p>
        </div>
      )}

      <AssignmentModal data={modalData} onClose={() => setModalData(null)} />
    </div>
  );
}
