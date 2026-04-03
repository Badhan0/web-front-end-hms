"use client";

import React, { useState } from "react";
import { 
  UserPlus, 
  Search, 
  PlusCircle, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { API_ENDPOINTS } from "@/lib/apiConfig";

export function UserHubTab({ users, stats, onStatusUpdate, isRefreshing, onDelete }: any) {
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ fullName: "", email: "", password: "", role: "doctor" });

  const filtered = (users || []).filter((u: any) => {
    const matchesRole = filterRole === "all" || u.role === filterRole;
    const matchesStatus = filterStatus === "all" || u.status === filterStatus;
    const nameMatch = u.fullName?.toLowerCase().includes(search.toLowerCase());
    const emailMatch = u.email?.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesStatus && (nameMatch || emailMatch);
  });

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(API_ENDPOINTS.AUTH.SIGNUP, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });
      if (res.ok) {
        setIsAddModalOpen(false);
        alert("New Institutional Account Created Successfully!");
      } else {
        const error = await res.json();
        alert(error.message || "Failed to create user");
      }
    } catch (err) { alert("Network Error"); }
  };

  return (
    <div className="space-y-10">
      <div className="bg-white rounded-[48px] border border-gray-100 p-10 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-12">
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 bg-blue-50 text-[#23408E] rounded-[24px] flex items-center justify-center shadow-inner">
                  <UserPlus size={32} />
               </div>
               <div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase">GLOBAL USER HUB</h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Institutional Credential Governance System</p>
               </div>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
               <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-6 py-4 bg-[#23408E] text-white rounded-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:shadow-xl hover:shadow-[#23408E]/20 transition-all border-b-4 border-blue-900 active:translate-y-1 active:border-b-0"
               >
                  <PlusCircle size={16} />
                  Add Global Staff
               </button>
               <div className="relative flex-1 md:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input 
                    placeholder="Search Institutional Cloud..." 
                    className="w-full pl-12 pr-4 py-4 bg-gray-50/50 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none border border-transparent focus:border-[#23408E]/20 text-gray-900" 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
               </div>
            </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-4">
           {["all", ...Object.keys(stats || {}).filter(r => r !== 'super_admin' && typeof stats[r] === 'number')].map((role) => (
             <button 
              key={role}
              onClick={() => setFilterRole(role)}
              className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filterRole === role ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                {role} {role !== 'all' && stats && stats[role] && <span className="ml-1 opacity-40">({stats[role]})</span>}
             </button>
           ))}
        </div>

        <div className="flex gap-2 mb-8">
           {["all", "active", "pending", "suspended"].map((st) => (
             <button 
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-5 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 ${filterStatus === st ? 'bg-blue-500 text-white' : 'bg-transparent text-gray-400 border border-gray-100'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${st === 'active' ? 'bg-emerald-400' : st === 'pending' ? 'bg-amber-400' : st === 'suspended' ? 'bg-red-400' : 'bg-gray-400'}`} />
                {st}
             </button>
           ))}
        </div>

        <div className="overflow-x-auto -mx-10 px-10">
          <table className="w-full text-left min-w-[1000px]">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-nowrap">Healthcare ID</th>
                <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Institutional Identity</th>
                <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-nowrap">Authority Level</th>
                <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest">Status</th>
                <th className="py-6 text-[10px] font-black text-gray-300 uppercase tracking-widest text-right">Goverance Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u: any, i: number) => (
                <tr key={i} className="hover:bg-blue-50/10 transition-all border-b border-gray-50 group">
                   <td className="py-8">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[10px] font-black text-[#23408E]">
                            #HS
                         </div>
                         <span className="text-[10px] font-black tracking-widest text-[#23408E] whitespace-nowrap overflow-hidden text-ellipsis max-w-[80px] block">{u._id?.substring(u._id.length-6).toUpperCase()}</span>
                      </div>
                   </td>
                   <td>
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-[#23408E] text-white flex items-center justify-center font-black relative overflow-hidden group-hover:scale-110 transition-transform">
                            {u.fullName?.[0]}
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                         </div>
                         <div>
                            <p className="text-sm font-black text-gray-900 leading-none mb-1 text-nowrap">{u.fullName}</p>
                            <p className="text-[10px] font-bold text-gray-400 lowercase">{u.email}</p>
                         </div>
                      </div>
                   </td>
                   <td>
                      <div className="flex flex-col gap-1">
                         <span className="text-[9px] font-black text-[#23408E] uppercase tracking-widest text-nowrap">{u.role}</span>
                         <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">Global Medical Layer</span>
                      </div>
                   </td>
                   <td>
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        u.status === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                        u.status === 'pending' ? 'bg-amber-50 text-amber-600 border border-amber-100 shadow-xl shadow-amber-500/10' :
                        'bg-red-50 text-red-600 border border-red-100'
                      }`}>
                         {u.status === 'pending' && <Clock size={10} className="animate-pulse" />}
                         {u.status}
                      </div>
                   </td>
                   <td className="text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         {u.status === 'pending' && (
                           <button onClick={() => onStatusUpdate(u._id, u.role, 'active')} className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-500 hover:text-white transition-all">
                              <CheckCircle2 size={16} />
                           </button>
                         )}
                         {u.status === 'active' && (
                           <button onClick={() => onStatusUpdate(u._id, u.role, 'suspended')} className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all">
                             <XCircle size={16} />
                           </button>
                         )}
                         {u.status === 'suspended' && (
                           <button onClick={() => onStatusUpdate(u._id, u.role, 'active')} className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-500 hover:text-white transition-all">
                             <CheckCircle2 size={16} />
                           </button>
                         )}
                         <button onClick={() => onDelete(u._id, u.role)} className="p-2.5 rounded-xl bg-gray-50 text-gray-400 border border-gray-100 hover:bg-red-600 hover:text-white transition-all">
                            <Trash2 size={16} />
                         </button>
                      </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
          {isRefreshing && <div className="p-20 text-center animate-pulse text-[10px] font-black text-[#23408E] uppercase tracking-widest">Synchronizing Medical Records...</div>}
        </div>
      </div>

      {/* Add User Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-md" />
             <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-xl rounded-[48px] overflow-hidden shadow-2xl border border-gray-100">
                <div className="bg-[#23408E] p-10 text-white relative">
                   <button onClick={() => setIsAddModalOpen(false)} className="absolute top-8 right-8 text-white/40 hover:text-white"><X /></button>
                   <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Issue New Identity</h3>
                   <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">ROOT LEVEL CREDENTIAL ISSUANCE</p>
                </div>
                <form onSubmit={handleAddUser} className="p-10 space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Identity</label>
                         <input required placeholder="Dr. John Doe" className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm font-black text-gray-900 border border-transparent focus:border-[#23408E]/20 outline-none" onChange={(e) => setNewUser({...newUser, fullName: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">System email</label>
                         <input required type="email" placeholder="john@nexus.health" className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm font-black text-gray-900 border border-transparent focus:border-[#23408E]/20 outline-none" onChange={(e) => setNewUser({...newUser, email: e.target.value})} />
                      </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Master Password</label>
                         <input required type="password" placeholder="••••••••" className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm font-black text-gray-900 border border-transparent focus:border-[#23408E]/20 outline-none" onChange={(e) => setNewUser({...newUser, password: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Authority Role</label>
                         <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl text-sm font-black text-gray-900 border border-transparent focus:border-[#23408E]/20 outline-none appearance-none" onChange={(e) => setNewUser({...newUser, role: e.target.value})}>
                            {["doctor", "nurse", "pharmacist", "receptionist", "pathologist", "radiologist", "accountant", "admin"].map(r => (
                               <option key={r} value={r}>{r.toUpperCase()}</option>
                            ))}
                         </select>
                      </div>
                   </div>
                   <button type="submit" className="w-full py-6 bg-[#23408E] text-white rounded-3xl text-[10px] font-black uppercase tracking-widest mt-10 hover:shadow-2xl hover:shadow-[#23408E]/40 transition-all border-b-4 border-blue-900">
                      Synchronize with Global Records
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
