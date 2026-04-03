"use client";

import React, { useState } from "react";
import { 
  CreditCard, 
  Search, 
  PlusCircle, 
  Activity, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Wallet,
  MoreVertical,
  ClipboardList,
  Upload,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  PiggyBank,
  Download,
  BarChart3,
  Globe,
  DollarSign
} from "lucide-react";

const invoices = [
  { id: "INV-1001", patient: "Ethan Hunt", amount: "$1,240.00", status: "Unpaid", type: "Surgery", date: "2m ago" },
  { id: "INV-1002", patient: "Maria Garcia", amount: "$245.00", status: "Paid", type: "Consultation", date: "15m ago" },
  { id: "INV-1003", patient: "David Smith", amount: "$82.00", status: "Processing", type: "Lab Work", date: "1h ago" },
  { id: "INV-1004", patient: "Linda Belcher", amount: "$450.00", status: "Paid", type: "Radiology", date: "3h ago" },
];

export function FinanceTab({ stats }: { stats?: any }) {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-12">
      {/* Finance Header & Action Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform">
               <Wallet size={40} strokeWidth={2.5} />
               <div className="absolute -top-3 -right-3 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center text-[10px] font-black animate-pulse">
                  $
               </div>
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">Finance Hub</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Globe size={12} className="text-emerald-600" /> Global Institutional Revenue Mainframe
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto relative z-10">
            <div className="relative flex-1 md:w-[400px]">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
               <input 
                 placeholder="Search Invoices / Claims..." 
                 className="w-full pl-14 pr-6 py-5 bg-gray-50/50 rounded-[28px] text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-emerald-500/10 text-gray-900 transition-all focus:bg-white focus:shadow-xl focus:shadow-emerald-500/5 placeholder:text-gray-300" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
               />
            </div>
            <button className="px-8 py-5 bg-emerald-600 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:shadow-2xl hover:shadow-emerald-600/20 transition-all border-b-4 border-emerald-800 active:translate-y-1 active:border-b-0">
               <Download size={18} /> Export Reports
            </button>
         </div>
      </div>

      {/* Finance Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
               <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <TrendingUp size={28} />
               </div>
               <span className="text-[10px] font-black text-[#23408E] uppercase tracking-widest">Revenue Today</span>
            </div>
            <h4 className="text-4xl font-black text-gray-900 leading-none">$24,840.00</h4>
            <p className="text-[10px] font-bold text-emerald-500 mt-4 uppercase tracking-widest">+12.4% from Yesterday</p>
         </div>
         <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
               <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                  <CreditCard size={28} />
               </div>
               <span className="text-[10px] font-black text-[#23408E] uppercase tracking-widest">Unpaid Claims</span>
            </div>
            <h4 className="text-4xl font-black text-gray-900 leading-none">$142,500.00</h4>
            <div className="w-full h-1.5 bg-gray-50 rounded-full mt-6 overflow-hidden">
               <div className="h-full bg-red-500" style={{ width: '64%' }} />
            </div>
         </div>
         <div className="bg-[#23408E] p-12 rounded-[56px] text-white shadow-2xl relative overflow-hidden group cursor-pointer">
            <div className="relative z-10 flex flex-col justify-between h-full">
               <div>
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                     <PiggyBank size={28} />
                  </div>
                  <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-2 italic">Institutional Fund State</p>
                  <h4 className="text-4xl font-black italic uppercase leading-none tracking-tighter">SECURE</h4>
               </div>
               <div className="flex items-center gap-4 mt-12 bg-white/5 p-4 rounded-3xl border border-white/5">
                  <Activity size={18} className="text-blue-200" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Monitoring Cashflow</span>
               </div>
            </div>
            <DollarSign className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-125 transition-transform" size={240} />
         </div>
      </div>

      {/* Main Billing Feed */}
      <div className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
         <div className="flex items-center justify-between mb-12">
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
               <FileText className="text-emerald-600" /> Ledger Stream
            </h3>
            <div className="flex items-center gap-2">
               {["All Invoices", "Pending", "Claims", "History"].map(f => (
                  <button key={f} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${f === 'All Invoices' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                     {f}
                  </button>
               ))}
            </div>
         </div>

         <div className="overflow-x-auto -mx-12 px-12">
            <table className="w-full text-left min-w-[1000px]">
               <thead>
                  <tr className="border-b border-gray-50">
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Transaction ID</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Patient Identity</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Department</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Total Amount</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-center">Status</th>
                     <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Goverance</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {invoices.map((inv, i) => (
                     <tr key={i} className="group hover:bg-blue-50/10 transition-all cursor-pointer">
                        <td className="py-10">
                           <div className="flex items-center gap-3">
                              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{inv.id}</span>
                              <span className="text-[9px] font-black text-gray-400 italic">{inv.date}</span>
                           </div>
                        </td>
                        <td>
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center font-black">
                                 {inv.patient[0]}
                              </div>
                              <span className="text-sm font-black text-gray-900 tracking-tight">{inv.patient}</span>
                           </div>
                        </td>
                        <td>
                           <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{inv.type}</span>
                        </td>
                        <td>
                           <span className="text-lg font-black text-gray-900 tracking-tighter">{inv.amount}</span>
                        </td>
                        <td className="text-center">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                              inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' :
                              inv.status === 'Unpaid' ? 'bg-red-50 text-red-600' :
                              'bg-amber-50 text-amber-600'
                           }`}>
                              {inv.status}
                           </span>
                        </td>
                        <td className="text-right">
                           <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                              <button className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                                 <PlusCircle size={16} /> Receipt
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
