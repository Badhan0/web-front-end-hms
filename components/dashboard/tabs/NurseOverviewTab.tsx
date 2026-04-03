"use client";

import React from "react";
import { 
  Users, 
  Activity, 
  Clock, 
  Thermometer, 
  Heart, 
  Bed, 
  AlertCircle,
  Stethoscope
} from "lucide-react";
import { motion } from "framer-motion";

export function NurseOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Assigned Patients", count: "08", icon: Users, color: "text-blue-500 bg-blue-50" },
    { label: "Critical Vitals", count: "03", icon: AlertCircle, color: "text-red-500 bg-red-50" },
    { label: "Check-ins Today", count: "12", icon: Clock, color: "text-emerald-500 bg-emerald-50" },
    { label: "Bed Occupancy", count: "85%", icon: Bed, color: "text-indigo-500 bg-indigo-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-[28px] flex items-center justify-center shadow-inner">
            <Heart size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              Nurse {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Floor Duty</span>
            </h2>
            <p className="text-sm font-bold text-rose-500 uppercase tracking-[0.2em]">Patient Care Unit • Level 3</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
           Emergency Protocol <AlertCircle size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-[36px] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <item.icon size={24} strokeWidth={2.5} />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
            <h4 className="text-3xl font-black text-gray-900 leading-none">{item.count}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Thermometer className="text-rose-500" /> Patient Vital Monitoring
             </h3>
             <span className="text-[10px] font-black bg-blue-50 text-blue-500 px-4 py-1.5 rounded-full uppercase">Real-time Data</span>
           </div>
           
           <div className="space-y-4">
             {[
               { name: "John Doe", bed: "Bed 402", blood: "120/80", heart: "72 bpm", temp: "98.6°F", condition: "Stable" },
               { name: "Sara Smith", bed: "Bed 405", blood: "140/95", heart: "90 bpm", temp: "101.2°F", condition: "Critical" },
               { name: "Robert Wilson", bed: "Bed 410", blood: "115/75", heart: "65 bpm", temp: "98.2°F", condition: "Active" },
             ].map((patient, i) => (
               <div key={i} className="flex items-center justify-between p-6 rounded-[32px] bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-[#23408E]/10 group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-rose-500 shadow-sm">
                       <Bed size={20} />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-gray-900">{patient.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{patient.bed} • Floor 3</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-10">
                    <div className="text-center">
                       <p className="text-[10px] font-black text-[#23408E] uppercase mb-1">Heart</p>
                       <p className="text-sm font-black text-gray-900 leading-none">{patient.heart}</p>
                    </div>
                    <div className="text-center">
                       <p className="text-[10px] font-black text-rose-500 uppercase mb-1">Temp</p>
                       <p className="text-sm font-black text-gray-900 leading-none">{patient.temp}</p>
                    </div>
                    <div className="text-right">
                       <span className={`text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest ${patient.condition === 'Critical' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                         {patient.condition}
                       </span>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm flex flex-col items-center justify-center text-center">
           <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-8 shadow-inner animate-pulse">
              <Activity size={48} strokeWidth={2.5} />
           </div>
           <h3 className="text-xl font-black text-gray-900 mb-2">Emergency Hub</h3>
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-10 leading-relaxed">Direct connection to the ICU and Surgical Wing dispatch units.</p>
           <button className="w-full bg-red-500 text-white py-5 rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-red-500/30 transition-all uppercase tracking-widest active:scale-95">
              Initiate Call
           </button>
           <button className="w-full mt-4 border border-gray-100 text-gray-400 py-5 rounded-3xl text-xs font-black hover:bg-gray-50 transition-all uppercase tracking-widest">
              Report Incident
           </button>
        </div>
      </div>
    </div>
  );
}
