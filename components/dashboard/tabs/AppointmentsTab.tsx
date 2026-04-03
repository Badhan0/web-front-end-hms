"use client";

import React, { useState } from "react";
import { 
  Calendar, 
  Search, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  User, 
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Stethoscope,
  Video,
  MapPin
} from "lucide-react";

const appointments = [
  { id: "APP-3001", patient: "Ethan Hunt", doctor: "Dr. Paul", time: "09:30 AM", status: "Confirmed", type: "In-Person", date: "Today" },
  { id: "APP-3002", patient: "Maria Garcia", doctor: "Dr. Sarah", time: "10:15 AM", status: "Ongoing", type: "Virtual", date: "Today" },
  { id: "APP-3003", patient: "David Smith", doctor: "Dr. Mike", time: "11:00 AM", status: "Pending", type: "Laboratory", date: "Tomorrow" },
  { id: "APP-3004", patient: "Linda Belcher", doctor: "Dr. Paul", time: "01:30 PM", status: "Confirmed", type: "In-Person", date: "Tomorrow" },
];

export function AppointmentsTab() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-12">
      {/* Appointments Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <Calendar size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  12
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Appointments</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Clock size={12} className="text-indigo-600" /> Institution-wide Specialized Checkup Dispatch
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Patient / Doctor Id..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-indigo-500/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-indigo-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-[#23408E] text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-[#23408E]/20 transition-all border-b-4 border-blue-900 active:translate-y-1 active:border-b-0 text-nowrap">
               <PlusCircle size={18} /> Schedule New
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Confirmed Today", val: "24", icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50" },
           { label: "Virtual Sessions", val: "06", icon: Video, color: "text-blue-500 bg-blue-50" },
           { label: "Lab Appointments", val: "12", icon: ClipboardList, color: "text-amber-500 bg-amber-50" },
           { label: "Critical Priority", val: "02", icon: AlertCircle, color: "text-red-500 bg-red-50" },
         ].map((stat, i) => (
            <div key={i} className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-gray-200 transition-all">
               <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
                  <stat.icon size={26} strokeWidth={2.5} />
               </div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
               <h4 className="text-3xl font-black text-gray-900">{stat.val}</h4>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
               <Stethoscope className="text-indigo-600" /> Active Dispatch Stream
            </h3>
            <div className="flex items-center gap-3">
               {["All Time", "Today", "Tomorrow", "Next Week"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'Today' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {appointments.map((app, i) => (
               <div key={i} className="bg-gray-50/50 p-8 rounded-[42px] border border-transparent hover:border-[#23408E]/10 hover:bg-white hover:shadow-2xl hover:shadow-[#23408E]/5 transition-all group flex items-start justify-between">
                  <div className="flex items-center gap-8">
                     <div className="w-20 h-20 bg-white rounded-[32px] flex flex-col items-center justify-center shadow-lg group-hover:bg-[#23408E] group-hover:text-white transition-all text-[#23408E]">
                        <span className="text-[9px] font-black uppercase tracking-widest opacity-60 group-hover:opacity-100 mb-1 leading-none">{app.date}</span>
                        <span className="text-xl font-black leading-none">{app.time.split(' ')[0]}</span>
                        <span className="text-[9px] font-black uppercase opacity-60 group-hover:opacity-100 leading-none">{app.time.split(' ')[1]}</span>
                     </div>
                     <div>
                        <div className="flex items-center gap-3 mb-2">
                           <span className="text-[10px] font-black text-[#23408E] uppercase tracking-widest">#{app.id}</span>
                           <span className={`px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-gray-100 italic ${app.status === 'Ongoing' ? 'text-emerald-500 animate-pulse' : 'text-gray-400'}`}>
                              {app.status}
                           </span>
                        </div>
                        <h4 className="text-2xl font-black text-gray-900 group-hover:tracking-tighter transition-all">{app.patient}</h4>
                        <div className="flex items-center gap-4 mt-4">
                           <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                              <Stethoscope size={14} className="text-blue-500" /> {app.doctor}
                           </span>
                           <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                              {app.type === 'Virtual' ? <Video size={14} className="text-rose-500" /> : <MapPin size={14} className="text-emerald-500" />} {app.type}
                           </span>
                        </div>
                     </div>
                  </div>
                  <button className="p-4 bg-white text-gray-300 rounded-2xl hover:text-gray-900 hover:shadow-xl transition-all shadow-sm">
                     <MoreVertical size={18} />
                  </button>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
