"use client";

import { motion } from "framer-motion";

export default function TypingIndicator({ align = "left" }) {
  const isRight = align === "right";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isRight ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`flex items-center gap-1 px-3.5 py-3 rounded-2xl shadow-sm ${
          isRight
            ? "bg-emerald-500 rounded-tr-sm"
            : "bg-white rounded-tl-sm border border-line"
        }`}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className={`w-1.5 h-1.5 rounded-full ${isRight ? "bg-white/80" : "bg-navy-300"}`}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
          />
        ))}
      </div>
    </motion.div>
  );
}
