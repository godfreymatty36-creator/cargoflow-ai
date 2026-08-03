"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function AssignmentModal({ data, onClose }) {
  useEffect(() => {
    if (!data) return undefined;
    const t = setTimeout(onClose, 2400);
    return () => clearTimeout(t);
  }, [data, onClose]);

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/55 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-panel p-8 w-full max-w-sm text-center relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-navy-500/5 blur-2xl pointer-events-none" />

            <div className="relative mx-auto w-20 h-20 mb-5">
              <motion.div
                className="absolute inset-0 rounded-full bg-emerald-500/20"
                initial={{ scale: 0.5, opacity: 0.9 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 14, stiffness: 260, delay: 0.05 }}
                className="relative w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-glow"
              >
                <svg width="32" height="32" viewBox="0 0 34 34" fill="none">
                  <motion.path
                    d="M8 18 L14 24 L26 10"
                    stroke="white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
                  />
                </svg>
              </motion.div>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-lg font-semibold text-navy-900"
            >
              Driver assigned
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36 }}
              className="text-[13.5px] text-navy-500 mt-1.5"
            >
              {data.driverName} is now on{" "}
              <span className="font-mono text-navy-700">{data.orderId}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
              className="mt-5 rounded-2xl bg-mist p-4 text-left space-y-2"
            >
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-navy-400">Route</span>
                <span className="font-medium text-navy-800">{data.route}</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-navy-400">Vehicle</span>
                <span className="font-medium text-navy-800">{data.vehicle}</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-navy-400">Pickup</span>
                <span className="font-medium text-navy-800">{data.pickupTime}</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[11.5px] text-navy-300 mt-4"
            >
              Status updated to In Transit
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
