"use client";

import React from "react";
import { 
  Heart, 
  Calendar, 
  Pill, 
  FileText, 
  User, 
  CreditCard,
  Bell,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

export function PatientOverviewTab({ user }: { user: any }) {
  const nextAppointment = { doctor: "Dr. Paul Badhan", specialty: "Cardiologist", date: "Oct 24, 2026", time: "10:30 AM" };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center gap-10 bg-white p-12 rounded-[48px] border border-gray-100 shadow-xl shadow-gray-200/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] text-[#23408E]">
          <Heart size={280} strokeWidth={1} />
        </div>

        <div className="w-24 h-24 rounded-[36px] bg-[#23408E] text-white flex items-center justify-center shadow-xl shadow-[#23408E]/30 text-3xl font-black">
          {user?.fullName[0]}
        </div>

        <div className="flex-1 text-center md:text-left">
           <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            Welcome back, <span className="text-[#23408E]">{user?.fullName.split(' ')[0]}</span>
           </h2>
           <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-none">Global Health ID: HMS-PT-{user?._id?.substring(0,6).toUpperCase()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
             <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                 <Calendar className="text-[#23408E]" /> Upcoming Checkup
               </h3>
               <button className="text-[10px] font-black text-[#23408E] uppercase tracking-widest border-b border-[#23408E]">Reschedule</button>
             </div>
             
             <div className="p-8 rounded-[32px] bg-[#F8FAFC] border border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-6">
                 <div className="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-blue-500">
                    <User size={24} />
                 </div>
                 <div>
                    <h4 className="font-black text-gray-900 tracking-tight">{nextAppointment.doctor}</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{nextAppointment.specialty}</p>
                 </div>
               </div>
               <div className="text-right">
                 <p className="text-lg font-black text-[#23408E] tracking-tight">{nextAppointment.date}</p>
                 <p className="text-xs font-black text-emerald-50 uppercase tracking-widest">{nextAppointment.time}</p>
               </div>
             </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { label: "Active Prescription", val: "03", icon: Pill, color: "text-blue-500", bg: "bg-blue-50" },
               { label: "Medical History", val: "12", icon: FileText, color: "text-indigo-500", bg: "bg-indigo-50" },
               { label: "Lab Results", val: "05", icon: FileText, color: "text-amber-500", bg: "bg-amber-50" },
             ].map((item, i) => (
               <div key={i} className="bg-white p-8 rounded-[36px] border border-gray-100 shadow-sm hover:translate-y-[-4px] transition-all cursor-pointer group">
                  <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <item.icon size={22} strokeWidth={2.5} />
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
                  <h4 className="text-3xl font-black text-gray-900 leading-none">{item.val}</h4>
               </div>
             ))}
           </div>
        </div>

        <div className="space-y-8">
           <div className="bg-gradient-to-br from-gray-900 to-black rounded-[42px] p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 p-12 opacity-10">
                <CreditCard size={200} />
              </div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-12">Institutional Billing</p>
              <div className="mb-12">
                <p className="text-xs font-bold text-gray-400 mb-2">Outstanding Dues</p>
                <h4 className="text-5xl font-black tracking-tighter">$1,244.00</h4>
              </div>
              <button className="w-full bg-white text-black py-5 rounded-3xl text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95 shadow-xl">
                Pay Securely
              </button>
           </div>

           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
             <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
               <Bell className="text-blue-500" /> Notifications
             </h3>
             <div className="space-y-6">
               {[
                 "Reports are ready for pick-up",
                 "Your prescription has been renewed",
                 "Appointment confirmed by Dr. Paul",
               ].map((notif, i) => (
                 <div key={i} className="flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors rounded-2xl cursor-pointer group">
                    <div className="w-2 h-2 rounded-full bg-[#23408E] mt-1.5 shadow-xl shadow-[#23408E]/40" />
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wide leading-relaxed group-hover:text-gray-900">{notif}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
