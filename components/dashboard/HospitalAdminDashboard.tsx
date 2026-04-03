"use client";

import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Settings as SettingsIcon,
  LayoutDashboard,
  RefreshCcw,
  Users,
  Activity,
  FileCheck,
  Building,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- TAB COMPONENTS ---
import { HospitalAdminOverviewTab } from "./tabs/HospitalAdminOverviewTab";
import { UserHubTab } from "./tabs/UserHubTab";
import { AnalyticsTab } from "./tabs/AnalyticsTab";
import { SecurityTab } from "./tabs/SecurityTab";
import { SettingsTab } from "./tabs/SettingsTab";

import { API_ENDPOINTS } from "@/lib/apiConfig";

export default function HospitalAdminDashboard({ user, defaultTab }: { user?: any, defaultTab?: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab || "overview");
  const [stats, setStats] = useState<any>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getAuthHeader = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("hms_token") : null;
    return { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  };

  useEffect(() => {
    if (defaultTab) setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    refreshData();
  }, [activeTab]);

  const refreshData = async () => {
    setIsRefreshing(true);
    try {
      const statsRes = await fetch(API_ENDPOINTS.ADMIN.STATS, { headers: { ...getAuthHeader() } });
      const statsData = await statsRes.json();
      setStats(statsData);
    } catch (e) {
      console.error("Refresh failed", e);
    }
    setIsRefreshing(false);
  };

  const menuItems = [
    { id: "overview", label: "Admin Pillar", icon: Building },
    { id: "users", label: "Staff Directory", icon: Users },
    { id: "analytics", label: "Operations", icon: Activity },
    { id: "security", label: "Access Control", icon: Lock },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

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
          {activeTab === "overview" && <HospitalAdminOverviewTab />}
          {activeTab === "users" && <UserHubTab />}
          {activeTab === "analytics" && <AnalyticsTab stats={stats} />}
          {activeTab === "security" && <SecurityTab />}
          {activeTab === "settings" && <SettingsTab user={user} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
