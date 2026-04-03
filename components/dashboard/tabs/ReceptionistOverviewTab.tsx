"use client";

import React from "react";
import { 
  Users, 
  Calendar, 
  MapPin, 
  Clock, 
  CreditCard, 
  BookOpen, 
  Search,
  PlusCircle,
  Phone
} from "lucide-react";
import { motion } from "framer-motion";

export function ReceptionistOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Today's Visitors", value: "48", icon: Users, color: "text-blue-500 bg-blue-50" },
    { label: "New Registrations", value: "12", icon: PlusCircle, color: "text-emerald-500 bg-emerald-50" },
    { label: "Pending Bills", value: "05", icon: CreditCard, color: "text-amber-500 bg-amber-50" },
    { label: "Assigned Appointments", value: "24", icon: Calendar, color: "text-indigo-500 bg-indigo-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[28px] flex items-center justify-center shadow-inner">
            <BookOpen size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Front Desk</span>
            </h2>
            <p className="text-sm font-bold text-indigo-600 uppercase tracking-[0.2em]">Patient Reception Hub • Ground Floor</p>
          </div>
        </div>
        <div className="flex gap-4">
           <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
             Check-in Patient <PlusCircle size={18} />
           </button>
           <button className="px-8 py-4 border border-indigo-100 text-indigo-600 rounded-3xl text-sm font-black hover:bg-indigo-50 transition-all active:scale-95 uppercase tracking-widest text-nowrap">
             Emergency Call <Phone size={18} />
           </button>
        </div>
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
                <Clock className="text-indigo-500" /> Patient Reception Queue
             </h3>
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input placeholder="Search Visitors..." className="pl-12 pr-4 py-3 bg-gray-50/50 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/20 transition-all" />
             </div>
           </div>
           
           <div className="space-y-4">
             {[
               { name: "John Doe", type: "New Registration", time: "9:30 AM", status: "In Waiting" },
               { name: "Sara Smith", type: "Re-Admission", time: "10:15 AM", status: "Critical Flow" },
               { name: "Robert Wilson", type: "OPD Appointment", time: "11:00 AM", status: "Verified" },
             ].map((patient, i) => (
               <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-indigo-50 group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-indigo-500 shadow-sm">
                       <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-gray-900 truncate max-w-[200px]">{patient.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{patient.type}</p>
                    </div>
                 </div>
                 <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-black text-indigo-500 uppercase">{patient.time}</p>
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{patient.status}</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-sm">
                       →
                    </button>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[42px] p-10 text-white shadow-2xl relative overflow-hidden group">
           <div className="absolute -top-10 -right-10 p-12 opacity-10">
              <Calendar size={200} />
           </div>
           <h3 className="text-xl font-black mb-12 flex items-center gap-3">
              Institutional Calender
           </h3>
           <div className="space-y-8 relative z-10">
              {[
                { label: "Next Shift", val: "2:00 PM - 10:00 PM" },
                { label: "Pending Walk-ins", val: "08 Patients" },
                { label: "Today's Deliveries", val: "03 Packages" },
              ].map((item, i) => (
                <div key={i} className="pb-6 border-b border-white/10 last:border-0">
                   <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-1">{item.label}</p>
                   <h4 className="text-lg font-black tracking-tighter">{item.val}</h4>
                </div>
              ))}
           </div>
           <button className="w-full mt-8 bg-white text-indigo-600 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95 shadow-xl">
              Sync Google Calendar
           </button>
        </div>
      </div>
    </div>
  );
}
