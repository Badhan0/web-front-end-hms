"use client";

import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Settings as SettingsIcon,
  LayoutDashboard,
  RefreshCcw,
  Calendar,
  Pill,
  FileText,
  CreditCard,
  User
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- TAB COMPONENTS ---
import { PatientOverviewTab } from "./tabs/PatientOverviewTab";
import { AppointmentsTab } from "./tabs/AppointmentsTab";
import { PharmacyTab } from "./tabs/PharmacyTab";
import { PatientRecordsTab } from "./tabs/PatientRecordsTab";
import { FinanceTab } from "./tabs/FinanceTab";
import { SettingsTab } from "./tabs/SettingsTab";

export default function PatientDashboard({ user, defaultTab }: { user: any, defaultTab?: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab || "overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (defaultTab) setActiveTab(defaultTab);
  }, [defaultTab]);

  const menuItems = [
    { id: "overview", label: "My Health Hub", icon: Heart },
    { id: "appointments", label: "Checkups", icon: Calendar },
    { id: "pharmacy", label: "Medications", icon: Pill },
    { id: "records", label: "Medical History", icon: FileText },
    { id: "billing", label: "Payments", icon: CreditCard },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm relative z-20">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === item.id 
                ? "bg-[#23408E] text-white shadow-xl shadow-[#23408E]/20" 
                : "text-gray-400 hover:bg-gray-50 bg-transparent"
              }`}
            >
              <item.icon size={16} strokeWidth={2.5} />
              {item.label}
            </button>
          ))}
        </div>
        <button onClick={refreshData} className={`p-4 rounded-2xl bg-gray-50 text-[#23408E] border border-[#23408E]/10 transition-all active:scale-95 ${isRefreshing ? 'animate-spin' : ''}`}>
            <RefreshCcw size={18} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
          {activeTab === "overview" && <PatientOverviewTab user={user} />}
          {activeTab === "appointments" && <AppointmentsTab />}
          {activeTab === "pharmacy" && <PharmacyTab />}
          {activeTab === "records" && <PatientRecordsTab />}
          {activeTab === "billing" && <FinanceTab />}
          {activeTab === "settings" && <SettingsTab user={user} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
