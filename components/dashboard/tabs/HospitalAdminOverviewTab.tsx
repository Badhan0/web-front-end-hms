"use client";

import React, { useEffect, useState } from "react";
import { API_ENDPOINTS } from "@/lib/apiConfig";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  UserPlus, 
  Users, 
  ShieldCheck, 
  FileCheck,
  Stethoscope,
  Heart,
  Activity
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function HospitalAdminOverviewTab() {
  const [pendingUsers, setPendingUsers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getAuthHeader = () => {
    const token = localStorage.getItem("hms_token");
    return { "Authorization": `Bearer ${token}` };
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [pendingRes, statsRes] = await Promise.all([
        fetch(API_ENDPOINTS.ADMIN.PENDING, { headers: { ...getAuthHeader() } }),
        fetch(API_ENDPOINTS.ADMIN.STATS, { headers: { ...getAuthHeader() } })
      ]);
      const pendingData = await pendingRes.json();
      const statsData = await statsRes.json();
      setPendingUsers(pendingData);
      setStats(statsData);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (userId: string, role: string, status: "active" | "suspended") => {
    try {
      const res = await fetch(API_ENDPOINTS.ADMIN.UPDATE_STATUS, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          ...getAuthHeader()
        },
        body: JSON.stringify({ userId, role, status })
      });
      if (res.ok) {
        setPendingUsers(prev => prev.filter(u => u._id !== userId));
        const statsRes = await fetch(API_ENDPOINTS.ADMIN.STATS, { headers: { ...getAuthHeader() } });
        setStats(await statsRes.json());
      }
    } catch (err) {
      alert("Action failed. Check console.");
    }
  };

  if (isLoading) return <div className="animate-pulse flex items-center justify-center min-h-[400px] text-[10px] font-black uppercase tracking-widest text-[#23408E]">Synchronizing Admin Mainframe...</div>;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: "Pending Approvals", count: pendingUsers.length, icon: Clock, color: "text-[#23408E] bg-[#23408E]/5" },
          { label: "Total Doctors", count: stats?.doctor || 0, icon: Stethoscope, color: "text-blue-600 bg-blue-50" },
          { label: "Active Nurses", count: stats?.nurse || 0, icon: Heart, color: "text-red-600 bg-red-50" },
          { label: "Registered Patients", count: stats?.patient || 0, icon: Users, color: "text-green-600 bg-green-50" },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            key={i} className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm flex items-center justify-between group hover:border-[#23408E]/10 transition-all"
          >
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <h4 className="text-4xl font-black text-gray-900 tracking-tighter">{stat.count}</h4>
            </div>
            <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center shadow-inner group-hover:rotate-6 transition-transform`}>
              <stat.icon size={28} strokeWidth={2.5} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-[56px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-12 py-10 border-b border-gray-50 flex items-center justify-between bg-gradient-to-r from-gray-50/50 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#23408E] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#23408E]/20">
              <ShieldCheck size={24} />
            </div>
            <div>
               <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Institutional Entry Gate</h3>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Active Personnel Credential Verification</p>
            </div>
          </div>
          <span className="px-6 py-2 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-amber-100 shadow-sm animate-pulse">
            {pendingUsers.length} Requests Awaiting
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-12 py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Master Identity</th>
                <th className="px-12 py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">System Email</th>
                <th className="px-12 py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Assigned Role</th>
                <th className="px-12 py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Mainframe Clearance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {pendingUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-12 py-20 text-center text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                      SYSTEM CLEAR: NO PENDING STAFF DISPATCH REQUESTS FOUND.
                    </td>
                  </tr>
                ) : (
                  pendingUsers.map((user, i) => (
                    <motion.tr 
                      key={user._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                      className="hover:bg-blue-50/5 transition-all group"
                    >
                      <td className="px-12 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-[#23408E] text-white flex items-center justify-center font-black text-sm relative overflow-hidden group-hover:scale-110 transition-transform">
                            {user.fullName.substring(0, 1)}
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div>
                             <span className="text-sm font-black text-gray-900 tracking-tight block">{user.fullName}</span>
                             <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">User-ID: {user._id?.substring(user._id.length-6).toUpperCase()}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-12 py-8 text-xs font-black text-gray-500 lowercase">{user.email}</td>
                      <td className="px-12 py-8">
                        <span className="px-4 py-1.5 bg-gray-50 text-[#23408E] rounded-full text-[9px] font-black uppercase tracking-widest border border-gray-100 shadow-sm">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-12 py-8 text-right">
                         <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                            <button 
                              onClick={() => handleAction(user._id, user.role, "active")}
                              className="px-6 py-3 bg-emerald-500 text-white rounded-2xl text-[9px] font-black uppercase tracking-widest hover:shadow-2xl hover:shadow-emerald-500/30 transition-all border-b-4 border-emerald-700 active:translate-y-1 active:border-b-0"
                            >
                              Authorize
                            </button>
                            <button 
                              onClick={() => handleAction(user._id, user.role, "suspended")}
                              className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all border border-red-100"
                            >
                              <XCircle size={18} />
                            </button>
                         </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
