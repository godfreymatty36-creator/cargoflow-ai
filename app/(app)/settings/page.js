"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Plus } from "lucide-react";
import { company, notificationPrefs, teamMembers } from "@/lib/mockData";

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={onChange}
      aria-pressed={enabled}
      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
        enabled ? "bg-emerald-500" : "bg-line"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Invited: "bg-amber-50 text-amber-700",
};

export default function SettingsPage() {
  const [prefs, setPrefs] = useState(notificationPrefs);

  function toggle(id) {
    setPrefs((p) => p.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)));
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Profile */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
      >
        <h3 className="font-display font-semibold text-navy-900">Profile</h3>
        <p className="text-[12.5px] text-navy-400 mt-0.5">Your account information</p>

        <div className="mt-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-lg font-semibold">
            {company.admin.initials}
          </div>
          <div>
            <p className="font-medium text-navy-900">{company.admin.name}</p>
            <p className="text-[13px] text-navy-400">{company.admin.role}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] font-medium text-navy-700 mb-1.5">Full name</label>
            <input
              defaultValue={company.admin.name}
              className="w-full h-11 px-3.5 rounded-xl border border-line bg-white text-[14px] text-navy-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 outline-none transition-shadow"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-navy-700 mb-1.5">Email</label>
            <div className="flex items-center gap-2 h-11 px-3.5 rounded-xl border border-line bg-mist text-[14px] text-navy-500">
              <Mail size={14} />
              {company.admin.email}
            </div>
          </div>
        </div>

        <button className="mt-5 h-10 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-[13.5px] font-medium transition-colors">
          Save changes
        </button>
      </motion.section>

      {/* Notifications */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
      >
        <h3 className="font-display font-semibold text-navy-900">Notifications</h3>
        <p className="text-[12.5px] text-navy-400 mt-0.5">Choose what you want to be notified about</p>

        <div className="mt-5 divide-y divide-line">
          {prefs.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
              <div className="pr-4">
                <p className="text-[13.5px] font-medium text-navy-800">{p.label}</p>
                <p className="text-[12px] text-navy-400 mt-0.5">{p.description}</p>
              </div>
              <Toggle enabled={p.enabled} onChange={() => toggle(p.id)} />
            </div>
          ))}
        </div>
      </motion.section>

      {/* Team */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-white rounded-2xl border border-line shadow-soft p-5 lg:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-navy-900">Team members</h3>
            <p className="text-[12.5px] text-navy-400 mt-0.5">People with access to this workspace</p>
          </div>
          <button className="h-9 px-3.5 rounded-xl border border-line text-[13px] font-medium text-navy-700 flex items-center gap-1.5 hover:bg-mist transition-colors">
            <Plus size={14} />
            Invite
          </button>
        </div>

        <div className="mt-4 divide-y divide-line">
          {teamMembers.map((m) => (
            <div key={m.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center text-[12px] font-semibold">
                  {m.initials}
                </div>
                <div>
                  <p className="text-[13.5px] font-medium text-navy-800">{m.name}</p>
                  <p className="text-[12px] text-navy-400">{m.role}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${statusStyles[m.status]}`}>
                {m.status}
              </span>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
