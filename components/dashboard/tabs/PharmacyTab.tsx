"use client";

import React, { useState } from "react";
import { 
  Pill, 
  Search, 
  PlusCircle, 
  Database, 
  FileText, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingDown,
  AlertCircle,
  Archive,
  BarChart3,
  Lock
} from "lucide-react";

export function PharmacyTab({ stats }: { stats?: any }) {
  const [search, setSearch] = useState("");

  const displaySales = stats?.pharmacy?.recentSales?.length > 0 ? stats.pharmacy.recentSales.map((s: any) => ({
    id: s.saleId,
    patient: s.patient,
    medicine: s.items?.[0]?.name || "Medical Supply",
    status: s.status === 'completed' ? 'Completed' : 'Processing',
    type: "Institutional",
    date: new Date(s.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })) : [
    { id: "PH-5001", patient: "Ethan Hunt", medicine: "Amoxicillin 500mg", status: "Ready for Pickup", type: "Antibiotic", date: "5m ago" },
    { id: "PH-5002", patient: "Maria Garcia", medicine: "Lisinopril 10mg", status: "Processing", type: "Hypertension", date: "15m ago" },
  ];

  return (
    <div className="space-y-12">
      {/* Pharmacy Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-rose-50 text-rose-600 rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <Pill size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-rose-600 text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  04
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Pharmacy</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Database size={12} className="text-rose-600" /> Automated Inventory & Prescription Governance
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Prescriptions / Medicines..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-rose-500/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-rose-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-rose-600 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-rose-600/20 transition-all border-b-4 border-rose-800 active:translate-y-1 active:border-b-0">
               <PlusCircle size={18} /> New Prescription
            </button>
         </div>
      </div>

      {/* Pharmacy Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Active Orders", val: "24", icon: ClipboardList, color: "bg-blue-50 text-blue-600" },
           { label: "Stock Alerts", val: "03", icon: AlertCircle, color: "bg-amber-50 text-amber-600" },
           { label: "Daily Revenue", val: "$4.2K", icon: BarChart3, color: "bg-emerald-50 text-emerald-600" },
           { label: "Vault Security", val: "LOCKED", icon: Lock, color: "bg-gray-100 text-gray-900" },
         ].map((stat, i) => (
           <div key={i} className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-gray-200 transition-all">
              <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                 <stat.icon size={28} />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <h4 className="text-3xl font-black text-gray-900">{stat.val}</h4>
           </div>
         ))}
      </div>

      {/* Main Prescription Feed */}
      <div className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
               <Archive className="text-rose-600" /> Global Inventory Stream
            </h3>
            <div className="flex items-center gap-2">
               {["All", "Processing", "Stock Alerts", "History"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'All' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {displaySales.map((px: any, i: number) => (
               <div key={i} className="bg-gray-50/50 p-8 rounded-[42px] border border-transparent hover:border-rose-100 hover:bg-white hover:shadow-2xl hover:shadow-rose-500/5 transition-all group flex items-start justify-between">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center shadow-sm text-gray-400 group-hover:text-rose-500 transition-colors">
                        <Pill size={32} />
                     </div>
                     <div>
                        <div className="flex items-center gap-2 mb-1">
                           <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">{px.id}</span>
                           <span className="text-[8px] font-bold text-gray-300 uppercase tracking-[0.2em]">{px.date}</span>
                        </div>
                        <h4 className="text-xl font-black text-gray-900 mb-1">{px.patient}</h4>
                        <p className="text-sm font-black text-gray-400 leading-none">{px.medicine}</p>
                        <div className="flex items-center gap-3 mt-4">
                           <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest shadow-sm ${
                              px.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                              px.status === 'Stock Alert' ? 'bg-red-50 text-red-600 animate-pulse' :
                              px.status === 'Processing' ? 'bg-amber-50 text-amber-600' :
                              'bg-rose-50 text-rose-600'
                           }`}>
                              {px.status}
                           </span>
                           <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest border border-gray-100 px-3 py-1.5 rounded-full">{px.type}</span>
                        </div>
                     </div>
                  </div>
                  <button className="p-4 bg-white text-gray-300 rounded-2xl hover:text-gray-900 hover:shadow-xl transition-all">
                     <MoreVertical size={18} />
                  </button>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
