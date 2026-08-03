"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Package,
  Users,
  Truck,
  MapPinned,
  Settings,
  Waypoints,
  LogOut,
  Gauge,
  MessageCircle,
  ClipboardCheck,
} from "lucide-react";
import { company } from "@/lib/mockData";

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

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-[264px] lg:shrink-0 h-screen sticky top-0 bg-navy-900 text-white">
      <div className="flex items-center gap-2.5 px-6 h-20 shrink-0">
        <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400">
          <Waypoints size={19} strokeWidth={2.25} />
        </div>
        <div className="leading-tight">
          <p className="font-display font-semibold text-[15px] tracking-tight text-white">
            {company.name}
          </p>
          <p className="text-[11px] text-navy-300 -mt-0.5">Operations Console</p>
        </div>
      </div>

      <nav className="flex-1 px-3.5 mt-2 space-y-1">
        {NAV.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-white/[0.08] text-white"
                  : "text-navy-200 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-full bg-emerald-400" />
              )}
              <Icon
                size={18}
                strokeWidth={2}
                className={active ? "text-emerald-400" : "text-navy-300 group-hover:text-white"}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3.5 pb-3">
        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-4">
          <p className="text-[11px] uppercase tracking-wide text-navy-300 font-medium mb-1">
            AI routing
          </p>
          <p className="text-[13px] text-navy-100 leading-snug">
            3 shipments optimized in the last hour
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" />
          </div>
        </div>
      </div>

      <div className="px-3.5 pb-5 pt-1 border-t border-white/[0.06] mt-1">
        <div className="flex items-center gap-3 px-2 pt-4">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-semibold shrink-0">
            {company.admin.initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{company.admin.name}</p>
            <p className="text-[11px] text-navy-300 truncate">{company.admin.role}</p>
          </div>
          <Link
            href="/login"
            aria-label="Sign out"
            className="text-navy-300 hover:text-white transition-colors"
          >
            <LogOut size={16} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
