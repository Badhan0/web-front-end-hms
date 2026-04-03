"use client";

import React from "react";
import { 
  Users, 
  Calendar, 
  FileText, 
  Activity, 
  Stethoscope, 
  Clock, 
  PlusCircle, 
  ChevronRight,
  ClipboardList
} from "lucide-react";
import { motion } from "framer-motion";

export function DoctorOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Today's Patients", value: "14", icon: Users, color: "text-blue-500 bg-blue-50" },
    { label: "Total Appointments", value: "28", icon: Calendar, color: "text-indigo-500 bg-indigo-50" },
    { label: "Pending Reports", value: "05", icon: FileText, color: "text-amber-500 bg-amber-50" },
    { label: "Critical Cases", value: "02", icon: Activity, color: "text-red-500 bg-red-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[28px] flex items-center justify-center shadow-inner">
            <Stethoscope size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              Dr. {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| On Duty</span>
            </h2>
            <p className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em]">Surgical Department • Level 4</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
           Start Rounds <PlusCircle size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            key={i} className="bg-white p-8 rounded-[36px] border border-gray-100 shadow-sm group"
          >
            <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <item.icon size={24} strokeWidth={2.5} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
            <h4 className="text-3xl font-black text-gray-900">{item.value}</h4>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm relative overflow-hidden">
          <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-2">
            <Clock className="text-blue-500" /> Patient Queue <span className="text-xs font-black bg-blue-50 text-blue-500 px-3 py-1 rounded-full uppercase ml-3">Priority Flow</span>
          </h3>
          
          <div className="space-y-4">
            {[
              { name: "John Doe", id: "P-10442", type: "Regular Checkup", time: "09:30 AM", status: "In Waiting" },
              { name: "Sara Smith", id: "P-99231", type: "Follow up", time: "10:15 AM", status: "Critical Path" },
              { name: "Robert Wilson", id: "P-10558", type: "Lab Results", time: "11:00 AM", status: "Arriving" },
            ].map((p, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-blue-50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center font-black text-[#23408E]">
                    {p.name[0]}
                  </div>
                  <div>
                    <h4 className="text-md font-black text-gray-900 tracking-tight">{p.name}</h4>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{p.type} • {p.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] font-black text-[#23408E] uppercase">{p.time}</p>
                    <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">{p.status}</p>
                  </div>
                  <ChevronRight size={20} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#23408E] to-[#1a306b] rounded-[42px] p-10 shadow-2xl shadow-[#23408E]/20 text-white relative overflow-hidden group">
          <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
             <ClipboardList size={280} strokeWidth={1} />
          </div>
          <h3 className="text-xl font-black mb-12 flex items-center justify-between">
            Quick Actions
            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs">?</span>
          </h3>
          <div className="space-y-4 relative z-10">
            {[
               "E-Prescription",
               "View Lab Results",
               "Medical Histories",
               "Institutional Mails",
            ].map((action, i) => (
              <button key={i} className="w-full text-left p-6 rounded-[28px] bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-xs font-black uppercase tracking-widest flex items-center justify-between group">
                {action}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">→</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
