"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutGrid,
  Package,
  Users,
  Truck,
  MapPinned,
  Settings,
  Waypoints,
  Menu,
  X,
  Bell,
  Search,
  Gauge,
  MessageCircle,
  PackageCheck,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { company } from "@/lib/mockData";
import { useAppData } from "@/lib/AppDataContext";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/executive", label: "Executive", icon: Gauge },
  { href: "/conversations", label: "AI Conversations", icon: MessageCircle },
  { href: "/dispatch", label: "Dispatch", icon: ClipboardCheck },
  { href: "/orders", label: "Orders", icon: Package },
  { href: "/drivers", label: "Drivers", icon: Truck },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/tracking", label: "Tracking", icon: MapPinned },
  { href: "/settings", label: "Settings", icon: Settings },
];

const TITLES = {
  "/dashboard": ["Dashboard", "Live overview of cargo operations"],
  "/executive": ["Executive Dashboard", "Today's performance at a glance"],
  "/conversations": ["AI Conversations", "Customer intake, handled by AI"],
  "/dispatch": ["Dispatch Center", "Assign drivers to pending shipments"],
  "/orders": ["Orders", "Manage and track every shipment"],
  "/drivers": ["Drivers", "Fleet and driver assignments"],
  "/customers": ["Customers", "Accounts and shipping activity"],
  "/tracking": ["Live Tracking", "Real-time shipment visibility"],
  "/settings": ["Settings", "Workspace and notification preferences"],
};

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [title, subtitle] = TITLES[pathname] || ["CargoFlow AI", ""];
  const { notifications, toast, dismissToast } = useAppData();
  const badgeCount = notifications.length;

  return (
    <div className="min-h-screen flex bg-canvas">
      <Sidebar />

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-navy-950/60 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-[78%] max-w-[300px] bg-navy-900 text-white z-50 lg:hidden flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between px-5 h-20 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Waypoints size={18} />
                  </div>
                  <p className="font-display font-semibold text-[15px] text-white">
                    {company.name}
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="text-navy-300 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 px-3.5 space-y-1">
                {NAV.map((item) => {
                  const active = pathname?.startsWith(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium ${
                        active ? "bg-white/[0.08] text-white" : "text-navy-200"
                      }`}
                    >
                      <Icon size={18} className={active ? "text-emerald-400" : "text-navy-300"} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-20 flex items-center gap-4 px-5 lg:px-8 bg-canvas/80 backdrop-blur-md border-b border-line">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden text-navy-700"
          >
            <Menu size={22} />
          </button>

          <div className="min-w-0">
            <h1 className="font-display font-semibold text-lg lg:text-xl text-navy-900 leading-tight truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-navy-400 hidden sm:block">{subtitle}</p>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2.5 lg:gap-3">
            <div className="hidden md:flex items-center gap-2 h-10 px-3.5 rounded-full bg-white border border-line text-sm text-navy-400 w-56 lg:w-72">
              <Search size={16} />
              <span className="truncate">Search orders, drivers, customers…</span>
            </div>
            <button
              aria-label="Notifications"
              className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white border border-line text-navy-600 hover:text-navy-900 transition-colors"
            >
              <Bell size={17} />
              {badgeCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-white text-[10px] font-semibold flex items-center justify-center border-2 border-canvas">
                  {badgeCount}
                </span>
              )}
            </button>
            <div className="w-10 h-10 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-xs font-semibold">
              {company.admin.initials}
            </div>
          </div>
        </header>

        <main className="flex-1 px-5 lg:px-8 py-6 lg:py-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-navy-900 text-white pl-3.5 pr-4 py-3 rounded-2xl shadow-panel max-w-[340px]"
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                toast.tone === "warning" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"
              }`}
            >
              {toast.tone === "warning" ? <AlertTriangle size={16} /> : <PackageCheck size={16} />}
            </div>
            <p className="text-[13px] leading-snug">{toast.text}</p>
            <button
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="ml-1 text-navy-400 hover:text-white transition-colors shrink-0"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
