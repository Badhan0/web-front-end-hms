"use client";

import React from "react";
import { 
  ShieldAlert, 
  Lock, 
  Activity
} from "lucide-react";

export function SecurityTab() {
  return (
    <div className="space-y-8">
       <div className="bg-red-50/50 p-12 rounded-[56px] border border-red-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 opacity-5 group-hover:rotate-12 transition-transform duration-1000">
             <ShieldAlert size={400} />
          </div>
          <div className="flex items-center gap-10 relative z-10">
             <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center text-red-500 shadow-2xl shadow-red-500/10 border border-red-50">
                <Lock size={40} strokeWidth={2.5} />
             </div>
             <div>
                <h3 className="text-3xl font-black text-gray-900 mb-2 leading-none uppercase tracking-tighter">PROTOCOL ROOT-001</h3>
                <p className="text-[10px] font-black text-red-600 uppercase tracking-widest opacity-60 flex items-center gap-2">
                   <Activity size={12} /> SECURED INSTITUTIONAL SESSION OVERRIDE
                </p>
             </div>
          </div>
          <button className="px-12 py-5 bg-red-600 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:shadow-2xl hover:shadow-red-500/40 active:scale-95 transition-all relative z-10 border-b-4 border-red-800">
             REVOKE ALL ACCESS TOKENS
          </button>
       </div>

       <div className="bg-white rounded-[48px] border border-gray-100 p-12 shadow-sm">
          <h3 className="text-xl font-black text-gray-900 mb-10 flex items-center gap-3">
             <Activity className="text-[#23408E]" /> Access Authorization Logs
          </h3>
          <div className="space-y-4">
             {[
               { e: "Login Access Authorized", u: "clinisyncapp@gmail.com", t: "2 minutes ago", r: "Success", c: "bg-emerald-50 text-emerald-500" },
               { e: "User Status Modified", u: "hospital_admin_root", t: "1 hour ago", r: "Modified", c: "bg-blue-50 text-blue-500" },
               { e: "Access Attempt Blocked", u: "unauthorized_node_33", t: "3 hours ago", r: "Violated", c: "bg-red-50 text-red-500" },
             ].map((log, i) => (
               <div key={i} className="grid grid-cols-4 items-center p-8 bg-gray-50/30 rounded-[32px] group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-50 cursor-pointer">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-black text-[#23408E] uppercase tracking-widest mb-1">{log.e}</p>
                    <p className="text-[8px] font-bold text-gray-300 uppercase leading-none italic">ID: LOG-00{i+124}</p>
                  </div>
                  <p className="text-xs font-black text-gray-900 text-ellipsis overflow-hidden whitespace-nowrap">{log.u}</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{log.t}</p>
                  <div className="text-right">
                    <span className={`px-6 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${log.c}`}>{log.r}</span>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
}
