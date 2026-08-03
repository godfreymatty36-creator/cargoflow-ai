"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Waypoints, ArrowRight, Package, Truck, ShieldCheck } from "lucide-react";
import RouteFlow from "@/components/RouteFlow";

const STATS = [
  { label: "Shipments moved / mo", value: "48,200+" },
  { label: "On-time rate", value: "97.4%" },
  { label: "Active fleet", value: "1,180" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("adaeze.nwosu@cargoflow.ai");
  const [password, setPassword] = useState("••••••••••");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 550);
  }

  return (
    <div className="min-h-screen flex bg-canvas">
      {/* Left — brand / signature panel */}
      <div className="relative hidden lg:flex lg:w-[54%] flex-col justify-between overflow-hidden bg-navy-900 text-white p-12 xl:p-16">
        <div className="absolute inset-0 bg-grid-fade" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        <div className="relative flex items-center gap-2.5">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400">
            <Waypoints size={20} />
          </div>
          <span className="font-display font-semibold text-[17px] tracking-tight">
            CargoFlow AI
          </span>
        </div>

        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[34px] xl:text-[42px] font-semibold leading-[1.08] tracking-tight text-balance max-w-lg"
          >
            Cargo operations that route, track, and think for themselves.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-navy-200 max-w-md text-[15px] leading-relaxed"
          >
            One console for dispatch, drivers, and delivery — with AI quietly
            watching every route for risk before it becomes a delay.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-2xl glass-dark p-5 max-w-md"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-[12px] font-medium text-navy-200 uppercase tracking-wide">
                Lagos → Abuja · Live
              </p>
              <span className="flex items-center gap-1.5 text-[12px] text-emerald-400 font-medium">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                In transit
              </span>
            </div>
            <RouteFlow className="w-full h-auto" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative flex items-center gap-8"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-xl font-semibold text-white">{s.value}</p>
              <p className="text-[12px] text-navy-300 mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[400px]"
        >
          <div className="flex lg:hidden items-center gap-2.5 mb-10">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-navy-900 text-emerald-400">
              <Waypoints size={18} />
            </div>
            <span className="font-display font-semibold text-[16px] text-navy-900">
              CargoFlow AI
            </span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-navy-900">Welcome back</h2>
          <p className="mt-1.5 text-[14px] text-navy-400">
            Sign in to your operations console.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-navy-700 mb-1.5">
                Work email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-line bg-white text-[14px] text-navy-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[13px] font-medium text-navy-700">Password</label>
                <span className="text-[12px] font-medium text-emerald-600 cursor-pointer hover:text-emerald-700">
                  Forgot password?
                </span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-line bg-white text-[14px] text-navy-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
              />
            </div>

            <label className="flex items-center gap-2 text-[13px] text-navy-500 pt-1">
              <input type="checkbox" defaultChecked className="rounded border-line accent-emerald-600 w-3.5 h-3.5" />
              Keep me signed in
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-[14px] font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
            >
              {loading ? "Signing in…" : "Sign in"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-line grid grid-cols-3 gap-3">
            {[
              { icon: Package, label: "482 active" },
              { icon: Truck, label: "1,180 fleet" },
              { icon: ShieldCheck, label: "SOC 2 ready" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 text-center text-[11px] text-navy-400"
              >
                <Icon size={16} className="text-navy-400" />
                {label}
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[12px] text-navy-400">
            This is a demo workspace. Any credentials will sign you in.
          </p>
          <p className="mt-2 text-center text-[12px] text-navy-400">
            Tracking a shipment?{" "}
            <Link href="/track" className="font-medium text-emerald-600 hover:text-emerald-700">
              Track without signing in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
