"use client";

import React from "react";
import { 
  TrendingUp, 
  BarChart3, 
  PieChart as PieIcon,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

export function AnalyticsTab({ stats }: { stats: any }) {
  const roles = Object.keys(stats || {}).filter(r => r !== 'super_admin' && typeof stats[r] === 'number');
  const maxVal = Math.max(...roles.map(r => stats[r]), 1);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Graph Card */}
        <div className="lg:col-span-2 bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm relative overflow-hidden">
           <div className="flex items-center justify-between mb-16">
              <div>
                <h3 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">USER DISTRIBUTION</h3>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2">Global Medical Mainframe Analytics</p>
              </div>
              <TrendingUp className="text-emerald-500" size={32} />
           </div>

           {/* Custom SVG/Motion Bar Chart */}
           <div className="h-[400px] flex items-end justify-between gap-6 px-4">
              {roles.map((role, i) => {
                const height = (stats[role] / maxVal) * 100;
                return (
                  <div key={role} className="flex-1 flex flex-col items-center group">
                    <div className="relative w-full flex flex-col items-center">
                       <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full max-w-[40px] bg-[#23408E] rounded-[20px] relative overflow-hidden group-hover:bg-[#1a316b] shadow-2xl shadow-[#23408E]/20"
                       >
                          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white/10 to-transparent" />
                          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                       </motion.div>
                       <motion.span 
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         className="absolute -top-10 text-xs font-black text-gray-900"
                       >
                         {stats[role]}
                       </motion.span>
                    </div>
                    <p className="mt-6 text-[9px] font-black text-gray-400 uppercase tracking-widest">{role}</p>
                  </div>
                );
              })}
           </div>
           
           <div className="absolute -bottom-20 -right-20 opacity-[0.02]">
              <BarChart3 size={400} />
           </div>
        </div>

        {/* Vital Info Side Column */}
        <div className="space-y-8">
           <div className="bg-[#23408E] text-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                 <h4 className="text-sm font-black uppercase tracking-widest opacity-60 mb-8">System Coverage</h4>
                 <div className="flex items-end gap-2 mb-2">
                    <h2 className="text-5xl font-black">94%</h2>
                    <span className="text-emerald-400 text-xs font-black mb-2 flex items-center gap-1">
                      <TrendingUp size={12} /> +2.4%
                    </span>
                 </div>
                 <p className="text-[10px] font-medium text-blue-100 opacity-60 max-w-[120px] leading-relaxed">Medical Staff synchronization across all wards.</p>
              </div>
              <div className="absolute top-0 right-0 p-10 opacity-10">
                 <PieIcon size={120} />
              </div>
           </div>

           <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm space-y-10 flex flex-col h-full">
              <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-3">
                 <Zap className="text-amber-500" size={20} /> VITAL INSIGHTS
              </h3>
              <div className="space-y-6 flex-1">
                 {[
                   { label: "Institutional Occupancy", val: "92%", color: "text-emerald-500" },
                   { label: "System Uptime Global", val: "99.9%", color: "text-blue-500" },
                   { label: "Staff Efficiency", val: "84%", color: "text-indigo-500" },
                 ].map((m, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer p-4 rounded-3xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{m.label}</p>
                       <h5 className={`text-xl font-black ${m.color} tracking-tighter`}>{m.val}</h5>
                    </div>
                 ))}
              </div>
              <button className="w-full py-5 rounded-[28px] bg-gray-50 text-[10px] font-black uppercase tracking-widest text-[#23408E] hover:bg-[#23408E] hover:text-white transition-all">
                 Generate PDF Summary
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
