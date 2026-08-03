"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Signal,
  Wifi,
  BatteryFull,
  MapPin,
  User,
  Package,
  Play,
  CheckCircle2,
  Truck,
  PenLine,
  Camera,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import DeliveryProgressBar from "@/components/DeliveryProgressBar";
import { useAppData } from "@/lib/AppDataContext";

const ACTIVE_ORDER = {
  id: "CFA-10482",
  customer: "Zenith Textiles Ltd",
  receiver: "Chidinma Okafor",
  receiverPhone: "0803 456 7821",
  pickupAddress: "22 Adeniyi Jones Avenue, Ikeja, Lagos",
  dropoffAddress: "15 Gwarinpa Estate, Abuja",
  cargoType: "Fashion items — bags and shoes",
  weight: "120 kg",
};

const FAIL_REASONS = ["Customer unavailable", "Wrong address", "Refused delivery"];

function ChecklistRow({ icon: Icon, label, sublabel, done, enabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={!enabled || done}
      className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors ${
        done
          ? "bg-emerald-50 border-emerald-100"
          : enabled
          ? "bg-white border-line hover:border-navy-300"
          : "bg-mist/60 border-line opacity-50 cursor-not-allowed"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
          done ? "bg-emerald-500 text-white" : "bg-white border border-line text-navy-500"
        }`}
      >
        {done ? <CheckCircle2 size={16} /> : <Icon size={15} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className={`text-[13px] font-medium ${done ? "text-emerald-800" : "text-navy-800"}`}>{label}</p>
        <p className="text-[11px] text-navy-400">{sublabel}</p>
      </div>
    </button>
  );
}

function DriverDeliveryContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") || ACTIVE_ORDER.id;
  const { updateDeliveryStatus } = useAppData();

  const [stage, setStage] = useState("not_started");
  const [signatureCollected, setSignatureCollected] = useState(false);
  const [photoCollected, setPhotoCollected] = useState(false);
  const [overlay, setOverlay] = useState(null); // "delivered" | "failed" | null
  const [showFailSheet, setShowFailSheet] = useState(false);

  const tripStarted = stage !== "not_started";
  const pickedUp = ["picked_up", "in_transit", "delivered", "failed"].includes(stage);
  const inTransit = ["in_transit", "delivered", "failed"].includes(stage);
  const podReady = signatureCollected && photoCollected;

  const progress =
    { not_started: 5, trip_started: 20, picked_up: 40 }[stage] ?? (inTransit ? (podReady ? 78 : 58) : 40);
  const currentStageIndex =
    stage === "delivered" ? 4 : stage === "in_transit" ? (podReady ? 3 : 2) : pickedUp ? 1 : 0;

  function startTrip() {
    if (stage !== "not_started") return;
    setStage("trip_started");
  }
  function pickupComplete() {
    if (stage !== "trip_started") return;
    setStage("picked_up");
  }
  function markInTransit() {
    if (stage !== "picked_up") return;
    setStage("in_transit");
  }
  function collectSignature() {
    if (!inTransit || signatureCollected) return;
    setSignatureCollected(true);
  }
  function uploadPhoto() {
    if (!inTransit || photoCollected) return;
    setPhotoCollected(true);
  }

  function markDelivered() {
    if (stage !== "in_transit" || !podReady) return;
    setOverlay("delivered");
    setTimeout(() => {
      updateDeliveryStatus({
        orderId,
        status: "Delivered",
        note: `Delivered — signed by ${ACTIVE_ORDER.receiver}`,
        statImpact: { deliveredToday: 1, inTransit: -1 },
        toastText: `${orderId} marked as Delivered`,
      });
      setStage("delivered");
      setOverlay(null);
    }, 1700);
  }

  function confirmFailed(reason) {
    setShowFailSheet(false);
    setOverlay("failed");
    setTimeout(() => {
      updateDeliveryStatus({
        orderId,
        status: "Failed Delivery",
        note: `Delivery attempt failed — ${reason}`,
        statImpact: { inTransit: -1 },
        toastText: `${orderId} marked as Failed Delivery`,
      });
      setStage("failed");
      setOverlay(null);
    }, 1600);
  }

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
          href="/driver"
          className="inline-flex items-center gap-1.5 text-[13px] text-navy-300 hover:text-white transition-colors mb-3"
        >
          <ArrowLeft size={14} /> Back to queue
        </Link>
        <h1 className="font-display text-xl font-semibold text-white">Delivery Screen</h1>
        <p className="text-[13px] text-navy-300 mt-1 font-mono">{orderId}</p>
      </div>

      {/* Phone frame */}
      <div className="relative w-[380px] max-w-full">
        <div
          className="relative bg-navy-950 rounded-[2.75rem] border-[6px] border-navy-800 shadow-panel overflow-hidden"
          style={{ height: 780 }}
        >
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

            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-4 relative">
              {stage !== "delivered" && stage !== "failed" && (
                <>
                  {/* Shipment summary */}
                  <div className="bg-white rounded-2xl border border-line shadow-soft p-4 mb-4">
                    <p className="text-[14.5px] font-semibold text-navy-900">{ACTIVE_ORDER.customer}</p>
                    <div className="mt-3 space-y-2.5">
                      <div className="flex items-start gap-2">
                        <MapPin size={14} className="text-navy-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] text-navy-400">{inTransit ? "Drop-off" : "Pickup"}</p>
                          <p className="text-[13px] text-navy-800 leading-snug">
                            {inTransit ? ACTIVE_ORDER.dropoffAddress : ACTIVE_ORDER.pickupAddress}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <User size={14} className="text-navy-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] text-navy-400">Receiver</p>
                          <p className="text-[13px] text-navy-800">
                            {ACTIVE_ORDER.receiver} · {ACTIVE_ORDER.receiverPhone}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Package size={14} className="text-navy-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] text-navy-400">Cargo</p>
                          <p className="text-[13px] text-navy-800">
                            {ACTIVE_ORDER.cargoType} · {ACTIVE_ORDER.weight}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <DeliveryProgressBar progress={progress} currentStageIndex={currentStageIndex} />
                    </div>
                  </div>

                  {/* Checklist */}
                  <p className="text-[11.5px] font-medium text-navy-400 uppercase tracking-wide mb-2">
                    Delivery steps
                  </p>
                  <div className="space-y-2">
                    <ChecklistRow
                      icon={Play}
                      label="Start Trip"
                      sublabel="Begin heading to pickup location"
                      done={tripStarted}
                      enabled={stage === "not_started"}
                      onClick={startTrip}
                    />
                    <ChecklistRow
                      icon={Package}
                      label="Pickup Complete"
                      sublabel="Cargo loaded and verified"
                      done={pickedUp}
                      enabled={stage === "trip_started"}
                      onClick={pickupComplete}
                    />
                    <ChecklistRow
                      icon={Truck}
                      label="In Transit"
                      sublabel="En route to drop-off"
                      done={inTransit}
                      enabled={stage === "picked_up"}
                      onClick={markInTransit}
                    />
                    <ChecklistRow
                      icon={PenLine}
                      label="Collect Signature"
                      sublabel={signatureCollected ? `Signed by ${ACTIVE_ORDER.receiver}` : "Required before delivery"}
                      done={signatureCollected}
                      enabled={inTransit && !signatureCollected}
                      onClick={collectSignature}
                    />
                    <ChecklistRow
                      icon={Camera}
                      label="Upload Delivery Photo"
                      sublabel={photoCollected ? "Photo attached" : "Required before delivery"}
                      done={photoCollected}
                      enabled={inTransit && !photoCollected}
                      onClick={uploadPhoto}
                    />
                  </div>

                  {/* Terminal actions */}
                  <div className="mt-5 space-y-2">
                    <button
                      onClick={markDelivered}
                      disabled={stage !== "in_transit" || !podReady}
                      className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13.5px] font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 size={15} />
                      Delivered
                    </button>
                    <button
                      onClick={() => setShowFailSheet(true)}
                      disabled={!inTransit}
                      className="w-full h-11 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed text-[13.5px] font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <XCircle size={15} />
                      Failed Delivery
                    </button>
                  </div>
                </>
              )}

              {stage === "delivered" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <CheckCircle2 size={30} />
                  </div>
                  <p className="text-[16px] font-semibold text-navy-900">Delivered</p>
                  <p className="text-[13px] text-navy-400 mt-1.5 max-w-[240px]">
                    Signed by {ACTIVE_ORDER.receiver}. The dashboard, tracking page, and customer timeline have
                    all been updated automatically.
                  </p>
                  <Link
                    href="/driver"
                    className="mt-6 h-10 px-5 rounded-xl bg-navy-900 text-white text-[13px] font-medium flex items-center justify-center"
                  >
                    Back to queue
                  </Link>
                </motion.div>
              )}

              {stage === "failed" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                    <XCircle size={30} />
                  </div>
                  <p className="text-[16px] font-semibold text-navy-900">Delivery marked as failed</p>
                  <p className="text-[13px] text-navy-400 mt-1.5 max-w-[240px]">
                    Dispatch has been notified and the order status was updated everywhere automatically.
                  </p>
                  <Link
                    href="/driver"
                    className="mt-6 h-10 px-5 rounded-xl bg-navy-900 text-white text-[13px] font-medium flex items-center justify-center"
                  >
                    Back to queue
                  </Link>
                </motion.div>
              )}

              {/* Fail reason sheet */}
              <AnimatePresence>
                {showFailSheet && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-navy-950/40 flex items-end z-20"
                    onClick={() => setShowFailSheet(false)}
                  >
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ type: "spring", damping: 26, stiffness: 300 }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white rounded-t-3xl p-5 pb-6"
                    >
                      <div className="w-10 h-1 rounded-full bg-line mx-auto mb-4" />
                      <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle size={16} className="text-rose-500" />
                        <p className="text-[14px] font-semibold text-navy-900">Why did the delivery fail?</p>
                      </div>
                      <div className="space-y-2">
                        {FAIL_REASONS.map((reason) => (
                          <button
                            key={reason}
                            onClick={() => confirmFailed(reason)}
                            className="w-full h-11 rounded-xl border border-line text-left px-4 text-[13.5px] text-navy-800 hover:border-rose-300 hover:bg-rose-50 transition-colors"
                          >
                            {reason}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Delivered / Failed confirmation overlay */}
              <AnimatePresence>
                {overlay && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-30"
                  >
                    <motion.div
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ type: "spring", damping: 20, stiffness: 260 }}
                      className="flex flex-col items-center text-center px-6"
                    >
                      <div className="relative w-16 h-16 mb-3">
                        <motion.div
                          className={`absolute inset-0 rounded-full ${
                            overlay === "delivered" ? "bg-emerald-500/20" : "bg-rose-500/20"
                          }`}
                          initial={{ scale: 0.5, opacity: 0.9 }}
                          animate={{ scale: 1.6, opacity: 0 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                        <div
                          className={`relative w-16 h-16 rounded-full flex items-center justify-center ${
                            overlay === "delivered" ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        >
                          {overlay === "delivered" ? (
                            <svg width="26" height="26" viewBox="0 0 34 34" fill="none">
                              <motion.path
                                d="M8 18 L14 24 L26 10"
                                stroke="white"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
                              />
                            </svg>
                          ) : (
                            <XCircle size={26} className="text-white" />
                          )}
                        </div>
                      </div>
                      <p className="text-[14px] font-semibold text-navy-900">
                        {overlay === "delivered" ? "Marking as delivered…" : "Reporting failed delivery…"}
                      </p>
                      <p className="text-[12px] text-navy-400 mt-1">
                        Updating dashboard, tracking, orders &amp; customer timeline
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <p className="relative text-[11.5px] text-navy-400 mt-6 text-center max-w-xs">
        Demo only — simulated with local state, propagated live to the ops dashboard.
      </p>
    </div>
  );
}

export default function DriverDeliveryPage() {
  return (
    <Suspense fallback={null}>
      <DriverDeliveryContent />
    </Suspense>
  );
}
