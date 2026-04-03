"use client";

import React from "react";
import { 
  Pill, 
  ShoppingCart, 
  AlertTriangle, 
  Clock, 
  ClipboardList, 
  PlusSquare,
  Package,
  Search
} from "lucide-react";
import { motion } from "framer-motion";

export function PharmacistOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Orders Pending", count: "18", icon: Clock, color: "text-amber-500 bg-amber-50" },
    { label: "Low Stock Items", count: "05", icon: AlertTriangle, color: "text-red-500 bg-red-50" },
    { label: "Fulfilled Today", count: "42", icon: ClipboardList, color: "text-blue-500 bg-blue-50" },
    { label: "Total Inventory", count: "1.2k", icon: Package, color: "text-indigo-500 bg-indigo-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[28px] flex items-center justify-center shadow-inner">
            <Pill size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Head Pharmacist</span>
            </h2>
            <p className="text-sm font-bold text-emerald-600 uppercase tracking-[0.2em]">Institutional Pharmacy Unit • Level 1</p>
          </div>
        </div>
        <div className="flex gap-4">
           <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
             Dispense <ClipboardList size={18} />
           </button>
           <button className="px-8 py-4 border border-gray-100 text-gray-400 rounded-3xl text-sm font-black hover:bg-gray-50 transition-all active:scale-95 uppercase tracking-widest text-nowrap">
             Add Stock +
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
            <h4 className="text-3xl font-black text-gray-900 leading-none">{item.count}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Clock className="text-amber-500" /> Pending Dispensations
             </h3>
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input placeholder="Search Prescriptions..." className="pl-12 pr-4 py-3 bg-gray-50/50 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/20 transition-all" />
             </div>
           </div>
           
           <div className="space-y-4">
             {[
               { med: "Amoxicillin 500mg", patient: "John Doe", doctor: "Dr. Paul", time: "2 mins ago", urgent: true },
               { med: "Paracetamol 1000mg", patient: "Sara Smith", doctor: "Dr. Sarah", time: "15 mins ago", urgent: false },
               { med: "Lisinopril 10mg", patient: "Robert Wilson", doctor: "Dr. Mike", time: "1 hour ago", urgent: false },
             ].map((order, i) => (
               <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-emerald-50 group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-emerald-500 shadow-sm">
                       <Pill size={20} />
                    </div>
                    <div>
                      <h4 className="text-md font-black text-gray-900 truncate max-w-[200px]">{order.med}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Patient: {order.patient} • Ref: {order.doctor}</p>
                    </div>
                 </div>
                 <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-black text-[#23408E] uppercase">{order.time}</p>
                      <p className={`text-[9px] font-black uppercase tracking-widest ${order.urgent ? 'text-red-500' : 'text-emerald-500'}`}>{order.urgent ? 'Immediate' : 'Ready'}</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                       →
                    </button>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="space-y-8">
           <div className="bg-red-50 rounded-[40px] border border-red-100 p-8 shadow-sm">
              <h3 className="text-lg font-black text-red-600 mb-6 flex items-center gap-2">
                 <AlertTriangle size={20} /> Low Stock Alerts
              </h3>
              <div className="space-y-4">
                {[
                  { item: "Insulin 10ml", stock: "2 left" },
                  { item: "Ventolin Inhaler", stock: "0 left" },
                  { item: "Cipro 500mg", stock: "8 left" },
                ].map((alert, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-red-50 flex items-center justify-between">
                     <p className="text-[11px] font-black text-gray-900 uppercase tracking-widest">{alert.item}</p>
                     <span className="text-[10px] font-black bg-red-100 text-red-600 px-3 py-1 rounded-full uppercase">{alert.stock}</span>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
             <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
               <Package className="text-blue-500" /> Recent Inventory
             </h3>
             <div className="space-y-6">
               {[
                 "Stock Refilled: Advil 200mg",
                 "Expired Batch Purged: Lot B-12",
                 "New Shipment Registered",
               ].map((log, i) => (
                 <div key={i} className="flex items-start gap-4 p-2 hover:bg-gray-50 transition-colors rounded-2xl group">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-relaxed group-hover:text-gray-900">{log}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
