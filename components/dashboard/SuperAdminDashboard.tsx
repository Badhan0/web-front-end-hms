"use client";

import React, { useEffect, useState } from "react";
import { API_ENDPOINTS } from "@/lib/apiConfig";
import { 
  Users, 
  ShieldAlert, 
  Database, 
  BarChart3, 
  RefreshCcw,
  FlaskConical,
  Pill,
  CreditCard,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Radiation
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- TAB COMPONENTS ---
import { SuperAdminOverviewTab } from "./tabs/SuperAdminOverviewTab";
import { UserHubTab } from "./tabs/UserHubTab";
import { AnalyticsTab } from "./tabs/AnalyticsTab";
import { SecurityTab } from "./tabs/SecurityTab";
import { DatabaseTab } from "./tabs/DatabaseTab";
import { PatientRecordsTab } from "./tabs/PatientRecordsTab";
import { LaboratoryTab } from "./tabs/LaboratoryTab";
import { PharmacyTab } from "./tabs/PharmacyTab";
import { FinanceTab } from "./tabs/FinanceTab";
import { RadiologyTab } from "./tabs/RadiologyTab";
import { SettingsTab } from "./tabs/SettingsTab";

export default function SuperAdminDashboard({ user, defaultTab }: { user?: any, defaultTab?: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab || "overview"); 
  const [stats, setStats] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getAuthHeader = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("hms_token") : null;
    return { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  };

  useEffect(() => { 
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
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
      
      if (activeTab === "users") {
        const usersRes = await fetch(API_ENDPOINTS.ADMIN.ALL, { headers: { ...getAuthHeader() } });
        setAllUsers(await usersRes.json());
      }
    } catch (e) { 
      console.error("Refresh failed", e); 
    }
    setIsRefreshing(false);
  };

  const handleStatusUpdate = async (userId: string, role: string, status: string) => {
    try {
      const res = await fetch(API_ENDPOINTS.ADMIN.UPDATE_STATUS, {
        method: "POST",
        headers: { ...getAuthHeader() },
        body: JSON.stringify({ userId, role, status })
      });
      if (res.ok) refreshData();
    } catch (e) { alert("Failed to update status"); }
  };

  const handleDeleteUser = async (userId: string, role: string) => {
    if(!confirm("Are you sure you want to permanently delete this account? Warning: This cannot be undone.")) return;
    try {
      const res = await fetch(API_ENDPOINTS.ADMIN.DELETE, {
        method: "POST", 
        headers: { ...getAuthHeader() },
        body: JSON.stringify({ userId, role })
      });
      if (res.ok) refreshData();
      else alert("Deletion failed");
    } catch (e) { alert("Network error during deletion"); }
  };

  const menuItems = [
    { id: "overview", label: "Executive Overview", icon: BarChart3 },
    { id: "users", label: "User Hub", icon: Users },
    { id: "patients", label: "Patients", icon: Users },
    { id: "lab", label: "Lab", icon: FlaskConical },
    { id: "pharmacy", label: "Pharmacy", icon: Pill },
    { id: "finance", label: "Finance", icon: CreditCard },
    { id: "radiology", label: "Radiology", icon: Radiation },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "security", label: "Security", icon: ShieldAlert },
    { id: "database", label: "Database", icon: Database },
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
              className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === item.id 
                ? "bg-[#23408E] text-white shadow-xl shadow-[#23408E]/20" 
                : "text-gray-400 hover:bg-gray-50 bg-transparent"
              }`}
            >
              <item.icon size={14} strokeWidth={2.5} />
              {item.label}
            </button>
          ))}
        </div>
        <button onClick={refreshData} className={`p-4 rounded-2xl bg-gray-50 text-[#23408E] border border-[#23408E]/10 transition-all active:scale-95 ${isRefreshing ? 'animate-spin' : ''}`}>
            <RefreshCcw size={18} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.2 }}>
          {activeTab === "overview" && <SuperAdminOverviewTab stats={stats} isRefreshing={isRefreshing} />}
          {activeTab === "users" && <UserHubTab users={allUsers} stats={stats} onStatusUpdate={handleStatusUpdate} onDelete={handleDeleteUser} isRefreshing={isRefreshing} />}
          {activeTab === "patients" && <PatientRecordsTab />}
          {activeTab === "lab" && <LaboratoryTab stats={stats} />}
          {activeTab === "pharmacy" && <PharmacyTab stats={stats} />}
          {activeTab === "finance" && <FinanceTab stats={stats} />}
          {activeTab === "radiology" && <RadiologyTab stats={stats} />}
          {activeTab === "analytics" && <AnalyticsTab stats={stats} />}
          {activeTab === "security" && <SecurityTab />}
          {activeTab === "database" && <DatabaseTab />}
          {activeTab === "settings" && <SettingsTab user={user} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
