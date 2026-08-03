"use client";

import { motion } from "framer-motion";
import { Check, CheckCheck } from "lucide-react";

export default function ChatBubble({ from, text, time }) {
  const isAi = from === "ai";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${isAi ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`relative max-w-[78%] sm:max-w-[65%] px-3.5 py-2.5 shadow-sm text-[13.5px] leading-relaxed whitespace-pre-line ${
          isAi
            ? "bg-emerald-500 text-white rounded-2xl rounded-tr-sm"
            : "bg-white text-navy-800 rounded-2xl rounded-tl-sm border border-line"
        }`}
      >
        {text}
        <span
          className={`flex items-center gap-1 justify-end mt-1.5 text-[10.5px] ${
            isAi ? "text-emerald-50/80" : "text-navy-400"
          }`}
        >
          {time}
          {isAi && <CheckCheck size={13} className="text-sky-200" />}
        </span>
      </div>
    </motion.div>
  );
}
