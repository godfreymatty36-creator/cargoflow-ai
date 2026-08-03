"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Signal,
  Wifi,
  BatteryFull,
  Bell,
  MapPin,
  Phone,
  Navigation,
  Package,
  User,
  Star,
  Home,
  ListChecks,
  Wallet,
} from "lucide-react";

const driverProfile = {
  name: "Emeka Obi",
  initials: "EO",
  vehicle: "Truck · KJA 442 XL",
  rating: 4.9,
};

const todayStats = [
  { label: "Deliveries", value: "3" },
  { label: "Distance", value: "182 km" },
  { label: "Earnings", value: "₦18,400" },
];

const deliveryQueue = [
  {
    id: "CFA-10482",
    customer: "Zenith Textiles Ltd",
    receiver: "Chidinma Okafor",
    receiverPhone: "0803 456 7821",
    pickupAddress: "22 Adeniyi Jones Avenue, Ikeja, Lagos",
    dropoffAddress: "15 Gwarinpa Estate, Abuja",
    cargoType: "Fashion items — bags and shoes",
    weight: "120 kg",
    priority: "Standard",
    distance: "276 km",
  },
  {
    id: "CFA-10486",
    customer: "Coral Bay Interiors",
    receiver: "Sam Eze",
    receiverPhone: "0805 221 4490",
    pickupAddress: "Lagos distribution hub",
    dropoffAddress: "Plot 14, Wuse II, Abuja",
    cargoType: "Home décor items",
    weight: "85 kg",
    priority: "Express",
    distance: "281 km",
  },
  {
    id: "CFA-10487",
    customer: "Bright Steps Academy",
    receiver: "Mrs. Funke Bello",
    receiverPhone: "0807 662 1183",
    pickupAddress: "Lagos distribution hub",
    dropoffAddress: "9 Aso Drive, Maitama, Abuja",
    cargoType: "School supplies",
    weight: "60 kg",
    priority: "Standard",
    distance: "284 km",
  },
];

export default function DriverAppPage() {
  const active = deliveryQueue[0];
  const upcoming = deliveryQueue.slice(1);

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center py-10 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative text-center mb-6">
        <Link
          href="/drivers"
          className="inline-flex items-center gap-1.5 text-[13px] text-navy-300 hover:text-white transition-colors mb-3"
        >
          <ArrowLeft size={14} /> Back to admin
        </Link>
        <h1 className="font-display text-xl font-semibold text-white">Driver App Preview</h1>
        <p className="text-[13px] text-navy-300 mt-1">A simplified experience for drivers on the road</p>
      </div>

      {/* Phone frame */}
      <div className="relative w-[380px] max-w-full">
        <div
          className="relative bg-navy-950 rounded-[2.75rem] border-[6px] border-navy-800 shadow-panel overflow-hidden"
          style={{ height: 780 }}
        >
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-navy-800 rounded-b-2xl z-20" />

          <div className="relative h-full bg-canvas flex flex-col">
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1 text-navy-900 text-[12px] font-medium shrink-0">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <Signal size={13} />
                <Wifi size={13} />
                <BatteryFull size={15} />
              </div>
            </div>

            {/* App header */}
            <div className="px-5 pt-3 pb-4 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-[12.5px] font-semibold">
                    {driverProfile.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-navy-900 leading-tight">{driverProfile.name}</p>
                    <p className="text-[11px] text-navy-400 flex items-center gap-1">
                      <Star size={10} className="fill-amber-400 text-amber-400" />
                      {driverProfile.rating} · {driverProfile.vehicle}
                    </p>
                  </div>
                </div>
                <button className="relative w-9 h-9 rounded-full bg-white border border-line flex items-center justify-center text-navy-500">
                  <Bell size={15} />
                  <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                {todayStats.map((s) => (
                  <div key={s.label} className="bg-white rounded-xl border border-line py-2.5 text-center">
                    <p className="text-[13.5px] font-display font-semibold text-navy-900">{s.value}</p>
                    <p className="text-[10px] text-navy-400 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 pb-4 relative">
              <p className="text-[11.5px] font-medium text-navy-400 uppercase tracking-wide mb-2">
                Current delivery
              </p>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-2xl border border-line shadow-soft p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[12px] text-navy-500">{active.id}</p>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700">
                    Awaiting pickup
                  </span>
                </div>
                <p className="text-[14.5px] font-semibold text-navy-900 mt-1.5">{active.customer}</p>

                <div className="mt-3 space-y-2.5">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-navy-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-navy-400">Pickup</p>
                      <p className="text-[13px] text-navy-800 leading-snug">{active.pickupAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <User size={14} className="text-navy-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-navy-400">Receiver</p>
                      <p className="text-[13px] text-navy-800">
                        {active.receiver} · {active.receiverPhone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Package size={14} className="text-navy-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-navy-400">Cargo</p>
                      <p className="text-[13px] text-navy-800">
                        {active.cargoType} · {active.weight}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <button className="flex-1 h-10 rounded-xl border border-line text-navy-700 text-[13px] font-medium flex items-center justify-center gap-1.5 hover:bg-mist transition-colors">
                    <Navigation size={14} />
                    Navigate
                  </button>
                  <button className="w-10 h-10 rounded-xl border border-line text-navy-700 flex items-center justify-center hover:bg-mist transition-colors shrink-0">
                    <Phone size={15} />
                  </button>
                </div>

                <Link
                  href={`/driver/delivery?order=${active.id}`}
                  className="w-full h-11 mt-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[13.5px] font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  Open Delivery Screen
                </Link>
              </motion.div>

              {upcoming.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11.5px] font-medium text-navy-400 uppercase tracking-wide mb-2">
                    Up next ({upcoming.length})
                  </p>
                  <div className="space-y-2.5">
                    {upcoming.map((d) => (
                      <div
                        key={d.id}
                        className="bg-white rounded-xl border border-line p-3 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-navy-400">{d.id}</p>
                          <p className="text-[13px] font-medium text-navy-800 truncate">{d.customer}</p>
                          <p className="text-[11px] text-navy-400 truncate">{d.dropoffAddress}</p>
                        </div>
                        <span className="text-[10.5px] px-2 py-1 rounded-full bg-mist text-navy-500 shrink-0">
                          {d.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom nav */}
            <div className="shrink-0 border-t border-line bg-white px-6 py-3 flex items-center justify-between">
              {[
                { icon: Home, label: "Home", active: true },
                { icon: ListChecks, label: "Deliveries", active: false },
                { icon: Wallet, label: "Earnings", active: false },
                { icon: User, label: "Profile", active: false },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-1">
                  <item.icon size={19} className={item.active ? "text-emerald-600" : "text-navy-300"} />
                  <span className={`text-[10px] ${item.active ? "text-emerald-600 font-medium" : "text-navy-300"}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="relative text-[11.5px] text-navy-400 mt-6 text-center max-w-xs">
        Demo only — simulated with local state, not connected to a real driver device yet.
      </p>
    </div>
  );
}
