"use client";

import { motion } from "framer-motion";

const NODES = [
  { x: 60, y: 210, label: "Lagos" },
  { x: 190, y: 120, label: "Ibadan" },
  { x: 340, y: 150, label: "Ilorin" },
  { x: 470, y: 70, label: "Abuja" },
];

const PATH = "M60,210 C120,150 150,140 190,120 C250,90 300,110 340,150 C390,100 430,70 470,70";

export default function RouteFlow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 540 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d={PATH}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d={PATH}
        stroke="#0FA968"
        strokeWidth="2"
        fill="none"
        className="route-dash"
        opacity="0.85"
      />

      {NODES.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="4.5" fill={i === NODES.length - 1 ? "#0FA968" : "#8B9ECF"} />
          <circle cx={n.x} cy={n.y} r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text
            x={n.x}
            y={n.y - 16}
            textAnchor="middle"
            fill="rgba(255,255,255,0.72)"
            fontSize="11"
            fontFamily="var(--font-body)"
          >
            {n.label}
          </text>
        </g>
      ))}

      <motion.circle
        r="5.5"
        fill="#0FA968"
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: "100%" }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ offsetPath: `path("${PATH}")` }}
      />
      <motion.circle
        r="10"
        fill="#0FA968"
        opacity={0.35}
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: "100%" }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ offsetPath: `path("${PATH}")` }}
      />
    </svg>
  );
}
