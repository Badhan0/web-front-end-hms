"use client";

import React from "react";
import { 
  CreditCard, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PieChart, 
  FileText, 
  TrendingUp, 
  Clock,
  Briefcase
} from "lucide-react";
import { motion } from "framer-motion";

export function AccountantOverviewTab({ user }: { user: any }) {
  const stats = [
    { label: "Today's Revenue", value: "$12,480", icon: TrendingUp, color: "text-emerald-500 bg-emerald-50" },
    { label: "Pending Bills", value: "24", icon: Clock, color: "text-amber-500 bg-amber-50" },
    { label: "Insurance Claims", value: "08", icon: FileText, color: "text-blue-500 bg-blue-50" },
    { label: "Staff Payroll", value: "Processed", icon: Briefcase, color: "text-indigo-500 bg-indigo-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-10 rounded-[42px] border border-gray-100 shadow-xl shadow-gray-200/20">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[28px] flex items-center justify-center shadow-inner">
            <DollarSign size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-gray-900 leading-tight">
              {user?.fullName.split(' ')[0]} <span className="text-gray-400 font-medium">| Finance Dept</span>
            </h2>
            <p className="text-sm font-bold text-indigo-600 uppercase tracking-[0.2em]">Institutional Financial Control • Level 5</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-[#23408E] text-white rounded-3xl text-sm font-black hover:shadow-2xl hover:shadow-[#23408E]/30 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest text-nowrap">
           Process Payroll <CreditCard size={18} />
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
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white rounded-[42px] border border-gray-100 p-10 shadow-sm">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                   <TrendingUp className="text-emerald-500" /> Recent Invoices
                </h3>
                <button className="text-[10px] font-black text-[#23408E] uppercase border-b border-[#23408E]">Export Statement</button>
             </div>
             
             <div className="space-y-4">
               {[
                 { ref: "INV-10224", patient: "John Doe", amount: "$1,200", status: "Paid", type: "Surgical Fees" },
                 { ref: "INV-10225", patient: "Sara Smith", amount: "$450", status: "Pending", type: "Lab Tests" },
                 { ref: "INV-10226", patient: "Robert Wilson", amount: "$90", status: "Overdue", type: "Consultation" },
               ].map((inv, i) => (
                 <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-emerald-50 group">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-emerald-500">
                          <CreditCard size={20} />
                       </div>
                       <div>
                         <h4 className="text-md font-black text-gray-900">{inv.ref}</h4>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{inv.patient} • {inv.type}</p>
                       </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                       <div>
                         <p className="text-[10px] font-black text-gray-900 uppercase">{inv.amount}</p>
                         <p className={`text-[9px] font-black uppercase tracking-widest ${inv.status === 'Paid' ? 'text-emerald-500' : 'text-amber-500'}`}>{inv.status}</p>
                       </div>
                       <div className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-all shadow-sm">
                          →
                       </div>
                    </div>
                 </div>
               ))}
             </div>
           </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[42px] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 p-12 opacity-10">
              <PieChart size={200} />
           </div>
           <div>
              <p className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] mb-4">Financial Health</p>
              <h3 className="text-3xl font-black mb-12 leading-tight">Hospital Budget <br/>Quarterly Review</h3>
              
              <div className="space-y-6">
                {[
                  { label: "Allocated", val: "$1.2M", percent: "80%" },
                  { label: "Expenses", val: "$840k", percent: "65%" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                       <p className="text-[10px] font-black text-indigo-200 uppercase">{item.label}</p>
                       <p className="text-[10px] font-black text-white">{item.val}</p>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-white" style={{ width: item.percent }} />
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <button className="w-full mt-10 bg-white text-indigo-700 py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95 shadow-xl">
              Financial Analysis Node
           </button>
        </div>
      </div>
    </div>
  );
}
