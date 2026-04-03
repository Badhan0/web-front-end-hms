"use client";

import React from "react";
import { 
  Users, 
  FlaskConical, 
  Pill, 
  CreditCard, 
  Radiation, 
  BarChart3, 
  ShieldAlert, 
  Database, 
  Settings as SettingsIcon,
  Activity,
  ArrowUpRight,
  Clock,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";

export function SuperAdminOverviewTab({ stats, isRefreshing }: any) {
  const cards = [
    { 
      id: "users", 
      label: "User Hub", 
      icon: Users, 
      value: (stats?.doctor || 0) + (stats?.nurse || 0) + (stats?.admin || 0), 
      sub: "Active Personnel", 
      color: "bg-blue-50 text-[#23408E]" 
    },
    { 
      id: "patients", 
      label: "Patients", 
      icon: Users, 
      value: stats?.patient || 0, 
      sub: "Registered Patients", 
      color: "bg-emerald-50 text-emerald-600" 
    },
    { 
      id: "lab", 
      label: "Laboratory", 
      icon: FlaskConical, 
      value: stats?.lab?.pending || 0, 
      sub: "Pending Samples", 
      color: "bg-amber-50 text-amber-600",
      extra: stats?.lab?.completed ? `${stats.lab.completed} Completed` : "Dynamic Analysis"
    },
    { 
      id: "pharmacy", 
      label: "Pharmacy", 
      icon: Pill, 
      value: stats?.pharmacy?.totalSales || 0, 
      sub: "Institutional Sales", 
      color: "bg-purple-50 text-purple-600" 
    },
    { 
      id: "finance", 
      label: "Finance", 
      icon: CreditCard, 
      value: "$" + (stats?.finance?.totalRevenue || 0), 
      sub: "Total Revenue", 
      color: "bg-teal-50 text-teal-600" 
    },
    { 
      id: "radiology", 
      label: "Radiology", 
      icon: Radiation, 
      value: "02", 
      sub: "Active Scans", 
      color: "bg-rose-50 text-rose-600" 
    },
    { 
      id: "analytics", 
      label: "Analytics", 
      icon: BarChart3, 
      value: "98.4%", 
      sub: "System Precision", 
      color: "bg-indigo-50 text-indigo-600" 
    },
    { 
      id: "security", 
      label: "Security", 
      icon: ShieldAlert, 
      value: "0", 
      sub: "Active Threats", 
      color: "bg-red-50 text-red-600" 
    },
    { 
      id: "database", 
      label: "Database", 
      icon: Database, 
      value: "99.9%", 
      sub: "Uptime Health", 
      color: "bg-cyan-50 text-cyan-600" 
    },
    // { 
    //   id: "settings", 
    //   label: "Settings", 
    //   icon: SettingsIcon, 
    //   value: "v2.0", 
    //   sub: "System Control", 
    //   color: "bg-gray-50 text-gray-600" 
    // },
  ];

  if (isRefreshing && !stats) {
    return <div className="p-20 text-center animate-pulse text-[10px] font-black text-[#23408E] uppercase tracking-widest">Synchronizing Mainframe Stats...</div>;
  }

  return (
    <div className="space-y-12">
      {/* Overview Welcome Section */}
      <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-sm overflow-hidden relative group">
         <div className="relative z-10">
            <p className="text-[10px] font-black text-[#23408E] uppercase tracking-[0.3em] mb-4">Institutional Real-time Telemetry</p>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-6 flex items-center gap-4">
              NEXUS CORE <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> OVERVIEW
            </h1>
            <p className="text-sm font-black text-gray-400 max-w-[400px] leading-relaxed uppercase italic">
              Global Command Center for Hospital Operations and Medical Informatics Governance.
            </p>
         </div>
         <Activity className="absolute -right-20 -top-20 text-blue-50/50 group-hover:scale-110 transition-transform" size={400} />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={card.id} 
            className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm hover:border-[#23408E]/20 transition-all group relative overflow-hidden"
          >
             <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-inner`}>
                   <card.icon size={24} />
                </div>
                <ArrowUpRight className="text-gray-200 group-hover:text-[#23408E] transition-colors" size={24} />
             </div>
             
             <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{card.label}</p>
                <div className="flex items-baseline gap-2">
                   <h2 className="text-3xl font-black text-gray-900 tracking-tighter">{card.value}</h2>
                   <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">{card.sub}</span>
                </div>
                {card.extra && (
                  <p className="mt-4 text-[9px] font-bold text-emerald-500 uppercase flex items-center gap-1">
                    <CheckCircle2 size={10} /> {card.extra}
                  </p>
                )}
             </div>

             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gray-50/50 rounded-full -rotate-12 translate-y-12 translate-x-12 group-hover:translate-y-6 group-hover:translate-x-6 transition-transform opacity-10" />
          </motion.div>
        ))}
      </div>

      {/* Lab Insight Card - Specialized Module */}
      {stats?.lab && (
        <div className="bg-gradient-to-br from-[#23408E] to-[#1a316b] rounded-[48px] p-12 text-white shadow-2xl relative overflow-hidden group">
           <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                 <div className="flex items-center gap-3 mb-6">
                    <div className="px-4 py-2 bg-white/10 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">Laboratory Core Data</div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                 </div>
                 <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Molecular Diagnostics<br />VL ANALYSIS QUEUE</h2>
                 <p className="text-sm text-blue-100/60 font-black uppercase tracking-widest max-w-[300px]">Active viral load samples identified in institutional database.</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="bg-white/5 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
                    <Clock className="text-amber-400 mb-4" size={24} />
                    <h3 className="text-4xl font-black mb-1">{stats.lab.pending}</h3>
                    <p className="text-[9px] font-black text-blue-200 uppercase tracking-widest">Pending Sync</p>
                 </div>
                 <div className="bg-white/5 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
                    <CheckCircle2 className="text-emerald-400 mb-4" size={24} />
                    <h3 className="text-4xl font-black mb-1">{stats.lab.completed}</h3>
                    <p className="text-[9px] font-black text-blue-200 uppercase tracking-widest">Completed Analysis</p>
                 </div>
              </div>
           </div>
           
           <FlaskConical className="absolute -right-20 -bottom-20 opacity-10 group-hover:scale-125 transition-transform" size={300} />
        </div>
      )}
    </div>
  );
}
