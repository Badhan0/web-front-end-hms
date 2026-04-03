"use client";

import React from "react";
import { 
  FlaskConical, 
  Trash2, 
  ArrowRight, 
  Search, 
  Activity, 
  Clock, 
  CheckCircle,
  FileText
} from "lucide-react";
import { motion } from "framer-motion";

export function PathologistOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Samples Pending", value: "24", icon: FlaskConical, color: "text-amber-500 bg-amber-50" },
    { label: "Completed Tests", value: "148", icon: CheckCircle, color: "text-emerald-500 bg-emerald-50" },
    { label: "Urgent Biopsies", value: "03", icon: Activity, color: "text-red-500 bg-red-50" },
    { label: "Reports Issued", value: "12", icon: FileText, color: "text-blue-500 bg-blue-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-amber-50 text-amber-600 rounded-[28px] flex items-center justify-center shadow-inner">
            <FlaskConical size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Lab Specialist</span>
            </h2>
            <p className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em]">Clinical Pathology Unit • Level 2</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
           Add New Sample <FlaskConical size={18} />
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
        <div className="lg:col-span-2 bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Clock className="text-amber-500" /> Lab Experiment Queue
             </h3>
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input placeholder="Search Lab-IDs..." className="pl-12 pr-4 py-3 bg-gray-50/50 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/20 transition-all" />
             </div>
           </div>
           
           <div className="space-y-4">
             {[
               { med: "Blood Culture", patient: "John Doe", doctor: "Dr. Paul", time: "30 mins left", urgent: true },
               { med: "Tissue Biopsy", patient: "Sara Smith", doctor: "Dr. Sarah", time: "2 hours left", urgent: false },
               { med: "Urine Analysis", patient: "Robert Wilson", doctor: "Dr. Mike", time: "1 hour left", urgent: false },
             ].map((job, i) => (
               <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-amber-50 group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-amber-500 shadow-sm">
                       <Activity size={20} />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-gray-900 truncate max-w-[200px]">{job.med}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Patient: {job.patient} • Ref: {job.doctor}</p>
                    </div>
                 </div>
                 <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-black text-[#23408E] uppercase">{job.time}</p>
                      <p className={`text-[9px] font-black uppercase tracking-widest ${job.urgent ? 'text-red-500' : 'text-emerald-500'}`}>{job.urgent ? 'In Progress' : 'Queued'}</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all shadow-sm">
                       →
                    </button>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-[42px] p-10 text-white shadow-2xl relative overflow-hidden group">
           <div className="absolute -top-10 -right-10 p-12 opacity-10">
              <FlaskConical size={200} />
           </div>
           <h3 className="text-xl font-black mb-12 flex items-center gap-3">
              Institutional Lab Mails
           </h3>
           <div className="space-y-6 relative z-10">
             {[
               "Report for P-1224 verified.",
               "Blood supply reaching critical.",
               "Lab maintenance scheduled.",
             ].map((msg, i) => (
               <div key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="w-2 h-2 rounded-full bg-white mt-1.5 shadow-xl shadow-white/40" />
                  <p className="text-[10px] font-black text-amber-50 uppercase tracking-widest leading-relaxed">{msg}</p>
               </div>
             ))}
           </div>
           <button className="w-full mt-10 bg-white text-amber-700 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-50 transition-all active:scale-95 shadow-xl">
              Internal Mail Hub
           </button>
        </div>
      </div>
    </div>
  );
}
