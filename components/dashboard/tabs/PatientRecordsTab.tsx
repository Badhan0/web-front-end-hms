"use client";

import React, { useState } from "react";
import { 
  Users, 
  Search, 
  PlusCircle, 
  Activity, 
  FileText, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Archive,
  BarChart3,
  Heart,
  Stethoscope,
  Calendar,
  Filter
} from "lucide-react";

const patients = [
  { id: "PAT-00124", name: "Ethan Hunt", age: 42, gender: "Male", bloodGroup: "O+", lastVisit: "2d ago", status: "Active" },
  { id: "PAT-00125", name: "Maria Garcia", age: 29, gender: "Female", bloodGroup: "A-", lastVisit: "1w ago", status: "Critical" },
  { id: "PAT-00126", name: "David Smith", age: 65, gender: "Male", bloodGroup: "B+", lastVisit: "3h ago", status: "On Treatment" },
  { id: "PAT-00127", name: "Linda Belcher", age: 38, gender: "Female", bloodGroup: "AB+", lastVisit: "Yesterday", status: "Discharged" },
  { id: "PAT-00128", name: "John Doe", age: 52, gender: "Male", bloodGroup: "O-", lastVisit: "5m ago", status: "Consultation" },
];

export function PatientRecordsTab() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-12">
      {/* Records Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-blue-50 text-[#23408E] rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <Users size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#23408E] text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  128
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Patient Records</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Stethoscope size={12} className="text-[#23408E]" /> Global Electronic Health Record (EHR) Mainframe
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Patient Name / ID..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-blue-500/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-blue-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-[#23408E] text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-[#23408E]/20 transition-all border-b-4 border-blue-900 active:translate-y-1 active:border-b-0">
               <PlusCircle size={18} /> Add New Patient
            </button>
         </div>
         
         <div className="absolute right-0 top-0 h-full w-1/4 bg-gradient-to-l from-blue-50/20 to-transparent pointer-events-none" />
      </div>

      {/* Global Census Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {[
           { label: "Total Admissions", val: "1,248", icon: Archive, color: "bg-blue-50 text-blue-600" },
           { label: "Critical Status", val: "12", icon: Heart, color: "bg-red-50 text-red-600" },
           { label: "Active Files", val: "842", icon: ClipboardList, color: "bg-emerald-50 text-emerald-600" },
           { label: "Avg Stay", val: "4.2 Days", icon: Calendar, color: "bg-amber-50 text-amber-600" },
         ].map((stat, i) => (
           <div key={i} className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-[#23408E]/10 transition-all">
              <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                 <stat.icon size={28} />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <h4 className="text-3xl font-black text-gray-900 leading-none">{stat.val}</h4>
           </div>
         ))}
      </div>

      {/* Patient Master List */}
      <div className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
               <Filter className="text-blue-500" /> Census Filtering
            </h3>
            <div className="flex items-center gap-2">
               {["All Units", "OPD", "Emergency", "IPD"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'All Units' ? 'bg-[#23408E] text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="overflow-x-auto -mx-12 px-12">
            <table className="w-full text-left min-w-[1000px]">
               <thead>
                  <tr className="border-b border-gray-50">
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Medical ID</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Master Identity</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Diagnostics</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-center">Status</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Goverance</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {patients.map((p, i) => (
                     <tr key={i} className="group hover:bg-blue-50/10 transition-all cursor-pointer">
                        <td className="py-10">
                           <div className="flex items-center gap-3">
                              <span className="text-[10px] font-black text-[#23408E] bg-blue-50 px-3 py-1 rounded-full">{p.id}</span>
                              <span className="text-[9px] font-black text-gray-400 italic">Sync: {p.lastVisit}</span>
                           </div>
                        </td>
                        <td>
                           <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#23408E] to-blue-900 text-white flex items-center justify-center font-black shadow-xl shrink-0">
                                 {p.name[0]}
                              </div>
                              <div className="flex flex-col">
                                 <span className="text-sm font-black text-gray-900 tracking-tight leading-none mb-1">{p.name}</span>
                                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{p.age}Y • {p.gender} • Blood Group {p.bloodGroup}</span>
                              </div>
                           </div>
                        </td>
                        <td>
                           <div className="flex items-center gap-2">
                              <div className="h-1.5 w-16 bg-gray-50 rounded-full overflow-hidden">
                                 <div className="h-full bg-blue-500" style={{ width: '70%' }} />
                              </div>
                              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Records Synced</span>
                           </div>
                        </td>
                        <td className="text-center">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm ${
                              p.status === 'Critical' ? 'bg-red-50 text-red-600 animate-pulse' :
                              p.status === 'Active' ? 'bg-blue-50 text-blue-600' :
                              p.status === 'On Treatment' ? 'bg-amber-50 text-amber-600' :
                              'bg-emerald-50 text-emerald-600'
                           }`}>
                              {p.status}
                           </span>
                        </td>
                        <td className="text-right">
                           <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                              <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl border border-gray-100 text-[9px] font-black uppercase tracking-widest hover:shadow-xl transition-all shadow-sm">
                                 Open EHR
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
