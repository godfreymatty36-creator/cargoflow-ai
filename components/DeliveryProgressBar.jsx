"use client";

import { motion } from "framer-motion";
import { Truck, CheckCircle2 } from "lucide-react";
import { trackingStages } from "@/lib/mockData";

export default function DeliveryProgressBar({ progress, currentStageIndex }) {
  return (
    <div className="pt-2 pb-1">
      <div className="relative h-1.5 rounded-full bg-line mx-2">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        {progress < 100 && (
          <motion.div
            className="absolute -top-[13px]"
            initial={{ left: "0%" }}
            animate={{ left: `${progress}%` }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transform: "translateX(-50%)" }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-7 h-7 rounded-full bg-navy-900 border-2 border-white shadow-soft flex items-center justify-center"
            >
              <Truck size={13} className="text-emerald-400" />
            </motion.div>
          </motion.div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-5 gap-1">
        {trackingStages.map((stage, i) => {
          const done = i < currentStageIndex || progress >= 100;
          const active = i === currentStageIndex && progress < 100;
          return (
            <div key={stage} className="flex flex-col items-center text-center gap-1.5">
              <div
                className={`w-2 h-2 rounded-full ${
                  done ? "bg-emerald-500" : active ? "bg-navy-900" : "bg-line"
                }`}
              />
              <p
                className={`text-[10.5px] sm:text-[11.5px] leading-tight ${
                  done || active ? "text-navy-800 font-medium" : "text-navy-400"
                }`}
              >
                {stage}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
