"use client";

import { motion } from "framer-motion";

const PATH = "M50,220 C110,160 140,150 190,130 C260,100 320,120 370,150 C420,90 460,60 530,50";

const NODE_START = { x: 50, y: 220 };
const NODE_END = { x: 530, y: 50 };

export default function TrackingMap({ progress, originLabel, destLabel, currentLabel }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy-900 text-white p-5 sm:p-7">
      <div className="absolute inset-0 bg-grid-fade" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="relative flex items-center justify-between mb-1">
        <span className="text-[11px] font-medium text-navy-300 uppercase tracking-wide">
          Simulated route
        </span>
        <span className="text-[11px] text-navy-400">Live GPS integration coming soon</span>
      </div>

      <svg viewBox="0 0 580 260" className="relative w-full h-auto mt-2" xmlns="http://www.w3.org/2000/svg">
        {/* Remaining path (muted) */}
        <path d={PATH} stroke="rgba(255,255,255,0.16)" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Traveled path (emerald, proportional to progress) */}
        <path
          d={PATH}
          stroke="#0FA968"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${progress} ${100 - progress}`}
          style={{ transition: "stroke-dasharray 1.1s cubic-bezier(0.22,1,0.36,1)" }}
        />

        {/* Origin marker */}
        <circle cx={NODE_START.x} cy={NODE_START.y} r="5" fill="#8B9ECF" />
        <circle cx={NODE_START.x} cy={NODE_START.y} r="10" fill="none" stroke="rgba(255,255,255,0.2)" />
        <text x={NODE_START.x} y={NODE_START.y + 26} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12">
          {originLabel}
        </text>

        {/* Destination marker */}
        <circle cx={NODE_END.x} cy={NODE_END.y} r="5" fill={progress >= 100 ? "#0FA968" : "#8B9ECF"} />
        <circle cx={NODE_END.x} cy={NODE_END.y} r="10" fill="none" stroke="rgba(255,255,255,0.2)" />
        <text x={NODE_END.x} y={NODE_END.y - 18} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12">
          {destLabel}
        </text>

        {/* Current position marker */}
        {progress < 100 && (
          <>
            <motion.circle
              r="11"
              fill="#0FA968"
              opacity={0.25}
              animate={{ scale: [1, 1.7, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ offsetPath: `path("${PATH}")`, offsetDistance: `${progress}%`, transformOrigin: "center" }}
            />
            <motion.g
              style={{ offsetPath: `path("${PATH}")`, offsetDistance: `${progress}%` }}
              animate={{ offsetDistance: `${progress}%` }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle r="7" fill="#0FA968" stroke="white" strokeWidth="2" />
            </motion.g>
          </>
        )}
      </svg>

      <div className="relative mt-3 flex items-center gap-2 text-[12.5px] text-navy-200">
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {progress < 100 && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          )}
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${progress >= 100 ? "bg-emerald-400" : "bg-emerald-400"}`} />
        </span>
        {currentLabel}
      </div>
    </div>
  );
}
