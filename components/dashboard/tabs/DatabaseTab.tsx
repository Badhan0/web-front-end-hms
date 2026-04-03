"use client";

import React from "react";
import { 
  Server, 
  Database, 
  RefreshCcw,
  Activity
} from "lucide-react";

export function DatabaseTab() {
  return (
    <div className="space-y-8">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm group hover:border-[#23408E]/10 transition-all">
             <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[#23408E] mb-6 group-hover:rotate-12 transition-transform">
                <Server size={30} />
             </div>
             <h4 className="text-xl font-black text-gray-900 mb-2 leading-none tracking-tight uppercase">Cluster 0 Mainframe</h4>
             <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-8 flex items-center gap-2">
                <Activity size={10} className="animate-pulse" /> MongoDB Atlas Master Node
             </p>
          </div>
          <div className="bg-white p-10 rounded-[42px] border border-gray-100 shadow-sm opacity-50 relative overflow-hidden">
             <div className="absolute inset-0 bg-gray-50/50 grayscale" />
             <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mb-6">
                <Database size={30} />
             </div>
             <h4 className="text-xl font-black text-gray-900 mb-2 leading-none uppercase">Archive Node 02</h4>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">SECURE BACKUP STATE</p>
          </div>
          <div className="bg-[#23408E] p-10 rounded-[42px] text-white shadow-2xl flex flex-col justify-center items-center text-center group cursor-pointer active:scale-95 transition-all relative overflow-hidden">
             <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-150 transition-transform duration-700">
                <RefreshCcw size={100} />
             </div>
             <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner border border-white/10">
                <RefreshCcw size={28} />
             </div>
             <h5 className="text-sm font-black uppercase tracking-widest">Execute Full Backup</h5>
          </div>
       </div>
    </div>
  );
}
