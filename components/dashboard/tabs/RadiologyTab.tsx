"use client";

import React, { useState } from "react";
import { 
  Zap, 
  Search, 
  PlusCircle, 
  Activity, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Monitor,
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Eye,
  Microscope,
  Radiation
} from "lucide-react";

const scans = [
  { id: "RAD-2001", patient: "Ethan Hunt", test: "Contrast Chest CT", status: "Scanning", priority: "High", date: "5m ago" },
  { id: "RAD-2002", patient: "Maria Garcia", test: "Lumbar Spine MRI", status: "In Review", priority: "Urgent", date: "15m ago" },
  { id: "RAD-2003", patient: "David Smith", test: "Abdominal Ultrasound", status: "Completed", priority: "Normal", date: "1h ago" },
  { id: "RAD-2004", patient: "Linda Belcher", test: "Chest X-Ray Digital", status: "Pending Review", priority: "Normal", date: "3h ago" },
];

export function RadiologyTab({ stats }: { stats?: any }) {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-12">
      {/* Radiology Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-violet-50 text-violet-600 rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <Radiation size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  ON
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Radiology</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Monitor size={12} className="text-violet-600" /> High-Resolution Medical Imaging Hub
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Scans / DICOM Data..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-violet-500/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-violet-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-violet-600 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-violet-600/20 transition-all border-b-4 border-violet-800 active:translate-y-1 active:border-b-0">
               <PlusCircle size={18} /> New Scan Request
            </button>
         </div>
      </div>

      {/* Radiology Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Active Scans", val: "04", icon: Activity, color: "bg-blue-50 text-blue-600" },
           { label: "Emergency MRI", val: "02", icon: AlertCircle, color: "bg-red-50 text-red-600" },
           { label: "Imaging Nodes", val: "08", icon: Monitor, color: "bg-violet-50 text-violet-600" },
           { label: "DICOM Uploads", val: "142", icon: Upload, color: "bg-emerald-100 text-emerald-900" },
         ].map((stat, i) => (
           <div key={i} className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-violet-100 transition-all">
              <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                 <stat.icon size={28} />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <h4 className="text-3xl font-black text-gray-900">{stat.val}</h4>
           </div>
         ))}
      </div>

      {/* Main Radiology Feed */}
      <div className="bg-white rounded-[56px] p-12 shadow-sm relative overflow-hidden text-gray-900 border border-gray-100">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
               <Eye className="text-violet-600" /> Image Interpretation Engine
            </h3>
            <div className="flex items-center gap-2">
               {["Scan Queue", "Critical", "Reported", "History"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'Scan Queue' ? 'bg-[#23408E] text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="space-y-6">
            {scans.map((scan, i) => (
               <div key={i} className="bg-gray-50/50 p-8 rounded-[42px] border border-transparent hover:border-violet-500/10 hover:bg-white hover:shadow-2xl hover:shadow-violet-500/5 transition-all group flex items-start justify-between">
                  <div className="flex items-center gap-8">
                     <div className="w-20 h-20 bg-white rounded-[32px] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform border border-gray-50">
                        <Monitor size={32} className="text-violet-600/20 group-hover:text-violet-600 transition-colors" />
                     </div>
                     <div>
                        <div className="flex items-center gap-3 mb-2">
                           <span className="text-[10px] font-black text-violet-600 uppercase tracking-widest">{scan.id}</span>
                           <span className={`px-3 py-1 rounded-full text-[7px] font-black uppercase tracking-widest ${scan.status === 'Scanning' ? 'bg-amber-50 text-amber-600 animate-pulse' : 'bg-blue-50 text-blue-600'}`}>
                              {scan.status}
                           </span>
                        </div>
                        <h4 className="text-2xl font-black mb-1 group-hover:tracking-tight transition-all text-gray-900">{scan.patient}</h4>
                        <p className="text-sm font-black text-gray-400 uppercase tracking-widest leading-none italic">{scan.test}</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-6 h-full justify-between">
                     <span className={`px-5 py-2 rounded-full text-[8px] font-black uppercase tracking-widest ${
                        scan.priority === 'Urgent' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-gray-100 text-gray-400'
                     }`}>
                        {scan.priority}
                     </span>
                     <div className="flex items-center gap-3 transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <button className="p-3 bg-white text-gray-400 rounded-2xl hover:bg-violet-600 hover:text-white transition-all shadow-sm border border-gray-100">
                           <FileText size={18} /> Review
                        </button>
                        <button className="p-3 bg-white text-gray-400 rounded-2xl hover:bg-gray-900 hover:text-white transition-all shadow-sm border border-gray-100">
                           <MoreVertical size={18} />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>
         
         <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-500/5 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
