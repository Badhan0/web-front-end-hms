"use client";

import React, { useState } from "react";
import { 
  FlaskConical, 
  Search, 
  PlusCircle, 
  Activity, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Microscope,
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from "lucide-react";

export function LaboratoryTab({ stats }: { stats?: any }) {
  const [search, setSearch] = useState("");

  const displayOrders = stats?.lab?.orders?.length > 0 ? stats.lab.orders.map((o: any) => ({
    id: o.orderId,
    patient: o.patient,
    test: o.test,
    status: o.status,
    priority: o.priority,
    date: new Date(o.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })) : [
    { id: "LAB-8231", patient: "John Alexander", test: "Viral Load (VL) Analysis", status: "Processing", priority: "High", date: "2m ago" },
    { id: "LAB-8232", patient: "Sarah Miller", test: "Complete Blood Count", status: "Completed", priority: "Normal", date: "15m ago" },
    { id: "LAB-8233", patient: "Michael Ross", test: "Liver Function Test", status: "Pending Sample", priority: "Urgent", date: "Just now" },
  ];

  return (
    <div className="space-y-12">
      {/* Lab Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-blue-50 text-[#23408E] rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <FlaskConical size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#23408E] text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  {stats?.lab?.total || "09"}
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Laboratory</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Activity size={12} className="text-[#23408E]" /> Global Pathology & Diagnostics Unit
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Lab Orders / Patients..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-blue-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-[#23408E] text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-[#23408E]/20 transition-all border-b-4 border-blue-900 active:translate-y-1 active:border-b-0">
               <PlusCircle size={18} /> New Request
            </button>
         </div>
         
         <div className="absolute right-0 top-0 h-full w-1/4 bg-gradient-to-l from-blue-50/20 to-transparent pointer-events-none" />
      </div>

      {/* Lab Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-[#23408E]/10 transition-all">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
               <Clock size={28} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Pending Samples</p>
            <h4 className="text-3xl font-black text-gray-900">{stats?.lab?.pending || 0}</h4>
         </div>
         <div className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-[#23408E]/10 transition-all">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
               <CheckCircle2 size={28} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Analysis Completed</p>
            <h4 className="text-3xl font-black text-gray-900">{stats?.lab?.completed || 0}</h4>
         </div>
         <div className="bg-[#23408E] p-10 rounded-[42px] text-white shadow-2xl relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
               <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Activity size={28} />
               </div>
               <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-2">Analyzer Health</p>
               <h4 className="text-3xl font-black italic uppercase">OPTIMAL</h4>
            </div>
            <Microscope className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-125 transition-transform" size={200} />
         </div>
      </div>

      {/* Main Lab Orders Feed */}
      <div className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
               <ClipboardList className="text-[#23408E]" /> Analysis Queue
            </h3>
            <div className="flex items-center gap-2">
               {["All", "Processing", "Completed", "Emergency"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'Processing' ? 'bg-[#23408E] text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="overflow-x-auto -mx-12 px-12">
            <table className="w-full text-left min-w-[1000px]">
               <thead>
                  <tr className="border-b border-gray-50">
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Order Reference</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Patient Name</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Test Type</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-center">Priority</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Synchronization</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {displayOrders.map((o: any, i: number) => (
                     <tr key={i} className="group hover:bg-blue-50/10 transition-all cursor-pointer">
                        <td className="py-10">
                           <div className="flex items-center gap-3">
                              <span className="text-[10px] font-black text-[#23408E] bg-blue-50 px-3 py-1 rounded-full">{o.id}</span>
                              <span className="text-[9px] font-black text-gray-400 italic">{o.date}</span>
                           </div>
                        </td>
                        <td>
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center font-black">
                                 {o.patient[0]}
                              </div>
                              <span className="text-sm font-black text-gray-900 tracking-tight">{o.patient}</span>
                           </div>
                        </td>
                        <td>
                           <div className="flex flex-col">
                              <span className="text-xs font-black text-gray-900 uppercase tracking-widest">{o.test}</span>
                              <span className="text-[9px] font-bold text-gray-400 uppercase italic">Molecular Pathology Unit</span>
                           </div>
                        </td>
                        <td className="text-center">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                              o.priority === 'Urgent' ? 'bg-red-50 text-red-600' :
                              o.priority === 'High' ? 'bg-amber-50 text-amber-600' :
                              'bg-emerald-50 text-emerald-600'
                           }`}>
                              {o.priority}
                           </span>
                        </td>
                        <td className="text-right">
                           <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                              <button className="p-3 bg-blue-50 text-[#23408E] rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-sm">
                                 <Upload size={16} />
                              </button>
                              <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-black hover:text-white transition-all shadow-sm">
                                 <MoreVertical size={16} />
                              </button>
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
