"use client";

import React from "react";
import { 
  Users, 
  Calendar, 
  Activity, 
  FlaskConical, 
  Pill, 
  CreditCard,
  Search,
} from "lucide-react";

export default function GenericDashboard({ user }: { user: any }) {
  const roleInfo: any = {
    doctor: { label: "Medical Wing", icon: Activity, color: "text-blue-500 bg-blue-50" },
    nurse: { label: "Patient Care", icon: Heart, color: "text-red-500 bg-red-50" },
    receptionist: { label: "Front Desk", icon: Calendar, color: "text-indigo-500 bg-indigo-50" },
    pharmacist: { label: "Pharmacy Unit", icon: Pill, color: "text-emerald-500 bg-emerald-50" },
    pathologist: { label: "Pathology Lab", icon: FlaskConical, color: "text-amber-500 bg-amber-50" },
    radiologist: { label: "Imaging Unit", icon: Search, color: "text-rose-500 bg-rose-50" },
    accountant: { label: "Finance Dept", icon: CreditCard, color: "text-[#23408E] bg-[#23408E]/5" },
    patient: { label: "Patient Care Portal", icon: Users, color: "text-teal-500 bg-teal-50" },
  };

  const info = roleInfo[user.role] || roleInfo.patient;

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-12 rounded-[40px] border border-gray-100 shadow-xl shadow-gray-200/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-[#23408E]">
          <info.icon size={280} strokeWidth={1} />
        </div>
        
        <div className={`w-32 h-32 rounded-[32px] ${info.color} flex items-center justify-center shadow-inner border border-gray-100/50`}>
          <info.icon size={48} strokeWidth={2.5} />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            Welcome, <span className="text-[#23408E] uppercase">{user.fullName.split(' ')[0]}</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
             <span className="px-4 py-1.5 bg-gray-100 text-gray-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-gray-100">
              Department: {info.label}
            </span>
            <span className="px-4 py-1.5 bg-[#23408E]/10 text-[#23408E] rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse border border-[#23408E]/10">
              Active Medical Shift
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Pending Tasks", val: "04", col: "text-amber-600 bg-amber-50" },
          { label: "Patients Today", val: "12", col: "text-blue-600 bg-blue-50" },
          { label: "Messages", val: "02", col: "text-emerald-600 bg-emerald-50" },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:translate-y-[-4px] transition-all cursor-pointer group">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">{item.label}</p>
            <div className="flex items-center justify-between">
               <h3 className="text-4xl font-black text-gray-900 leading-none">{item.val}</h3>
               <div className={`w-8 h-8 rounded-full ${item.col} flex items-center justify-center text-[10px] font-black group-hover:scale-110 transition-transform`}>→</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Heart(props: any) { return <Activity {...props} />; }
