"use client";

import React from "react";
import { 
  Scan, 
  Search, 
  ArrowRight, 
  MessageCircle, 
  Camera, 
  Monitor, 
  Clock, 
  CheckCircle,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";

export function RadiologistOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "New Scans", value: "08", icon: Scan, color: "text-rose-500 bg-rose-50" },
    { label: "AI Assisted Reviews", value: "32", icon: Activity, color: "text-emerald-500 bg-emerald-50" },
    { label: "Report Overdue", value: "02", icon: Clock, color: "text-red-500 bg-red-50" },
    { label: "Device Health", value: "100%", icon: Monitor, color: "text-blue-500 bg-blue-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-[28px] flex items-center justify-center shadow-inner">
            <Camera size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Imaging Chief</span>
            </h2>
            <p className="text-sm font-bold text-rose-500 uppercase tracking-[0.2em]">Medical Imaging Dept • Level 1 (South)</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
           Review Recent Scans <Monitor size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-[36px] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <item.icon size={24} strokeWidth={2.5} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
            <h4 className="text-3xl font-black text-gray-900 leading-none">{item.value}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm relative overflow-hidden">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Clock className="text-rose-500" /> Imaging Review Console
             </h3>
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input placeholder="Search Studies..." className="pl-12 pr-4 py-3 bg-gray-50/50 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/20 transition-all" />
             </div>
           </div>
           
           <div className="space-y-4">
             {[
               { med: "Chest X-Ray", patient: "John Doe", doctor: "Dr. Paul", time: "Pending Review", urgent: true },
               { med: "Brain MRI", patient: "Sara Smith", doctor: "Dr. Sarah", time: "Processing...", urgent: false },
               { med: "Leg CT Scan", patient: "Robert Wilson", doctor: "Dr. Mike", time: "Ready", urgent: false },
             ].map((job, i) => (
               <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-rose-50 group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-rose-500 shadow-sm">
                       <Scan size={20} />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-gray-900 truncate max-w-[200px]">{job.med}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Patient: {job.patient} • Ref: {job.doctor}</p>
                    </div>
                 </div>
                 <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-black text-[#23408E] uppercase">{job.time}</p>
                      <p className={`text-[9px] font-black uppercase tracking-widest ${job.urgent ? 'text-red-500' : 'text-emerald-500'}`}>{job.urgent ? 'Critical Priority' : 'Routine'}</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all shadow-sm">
                       →
                    </button>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-gradient-to-br from-rose-500 to-rose-700 rounded-[42px] p-10 text-white shadow-2xl relative overflow-hidden group">
           <div className="absolute -right-10 -bottom-10 opacity-10">
              <Camera size={280} strokeWidth={1} />
           </div>
           <h3 className="text-xl font-black mb-12 flex items-center gap-3">
              Institutional AI Hub
           </h3>
           <div className="space-y-6 relative z-10">
             {[
               "AI flagged potential nodule in study C-122",
               "Bone density review complete for P-9923",
               "Liver assessment ready for validation.",
             ].map((msg, i) => (
               <div key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="w-2 h-2 rounded-full bg-white mt-1.5 shadow-xl shadow-white/40" />
                  <p className="text-[10px] font-black text-rose-50 uppercase tracking-widest leading-relaxed">{msg}</p>
               </div>
             ))}
           </div>
           <button className="w-full mt-10 bg-white text-rose-700 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 transition-all active:scale-95 shadow-xl">
              Enable AI Assistant
           </button>
        </div>
      </div>
    </div>
  );
}
