"use client";

import React, { useState } from "react";
import { 
  Settings, 
  Search, 
  Bell, 
  ShieldAlert, 
  Activity, 
  Globe, 
  Lock, 
  User, 
  Database,
  Grid,
  Monitor,
  Dna,
  LogOut,
  ChevronRight,
  Fingerprint,
  Zap,
  Server,
  Cloud,
  Moon,
  Sun
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { API_ENDPOINTS } from "@/lib/apiConfig";

export function SettingsTab({ user: externalUser }: { user?: any }) {
  const [activeSubTab, setActiveSubTab] = useState("profile");
  const [user, setUser] = useState<any>(externalUser || null);
  const [settings, setSettings] = useState<any>({
    notifications: true,
    twoFactorAuth: false,
    theme: "light",
    language: "en",
    mfaType: "app",
    ipRestriction: false
  });
  const [isSaving, setIsSaving] = useState(false);

  const getAuthHeader = () => {
     const token = typeof window !== 'undefined' ? localStorage.getItem("hms_token") : null;
     return { 
       "Authorization": `Bearer ${token}`,
       "Content-Type": "application/json"
     };
  };

  React.useEffect(() => {
    if (!user) {
      const savedUser = localStorage.getItem("hms_user");
      if (savedUser) setUser(JSON.parse(savedUser));
    }
    fetchSettings();
  }, [user]);

  const fetchSettings = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.SETTINGS.GET, { headers: { ...getAuthHeader() } });
      if (res.ok) {
        const data = await res.json();
        if (data.settings) setSettings(data.settings);
      }
    } catch (e) { console.error("Failed to load settings", e); }
  };

  const saveSettings = async (newSettings: any) => {
    setIsSaving(true);
    try {
      const res = await fetch(API_ENDPOINTS.SETTINGS.UPDATE, {
        method: "POST",
        headers: { ...getAuthHeader() },
        body: JSON.stringify({ settings: newSettings })
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
      }
    } catch (e) { alert("Synchronization error"); }
    setIsSaving(false);
  };

  if (!user) return null;

  const roleLabels: any = {
    super_admin: { label: "Root Administrator", tier: "institutional tier 0", color: "bg-gray-900" },
    admin: { label: "Hospital Administrator", tier: "institutional tier 1", color: "bg-blue-600" },
    doctor: { label: "Medical Specialist", tier: "institutional tier 2", color: "bg-violet-600" },
    nurse: { label: "Care Coordinator", tier: "institutional tier 3", color: "bg-emerald-600" },
    pharmacist: { label: "Pharmacy Unit Head", tier: "institutional tier 3", color: "bg-amber-600" },
    pathologist: { label: "Pathology Lead", tier: "institutional tier 3", color: "bg-indigo-600" },
    radiologist: { label: "Radiology Unit Head", tier: "institutional tier 3", color: "bg-rose-600" },
    accountant: { label: "Financial Director", tier: "institutional tier 2", color: "bg-cyan-600" },
    receptionist: { label: "Front Desk Operative", tier: "institutional tier 4", color: "bg-sky-600" },
    patient: { label: "Health Portal User", tier: "verified citizen", color: "bg-teal-600" },
  };

  const roleMeta = roleLabels[user.role] || { label: user.role, tier: "Standard User", color: "bg-gray-400" };

  const settingsItems = [
    { id: "profile", label: "My Profile", icon: User, roles: ["all"] },
    { id: "security", label: "Security & MFA", icon: Lock, roles: ["all"] },
    { id: "notifications", label: "Alert Config", icon: Bell, roles: ["all"] },
    { id: "infrastructure", label: "Cluster Nodes", icon: Server, roles: ["admin", "super_admin"] },
    { id: "medical", label: "Clinical Certs", icon: Zap, roles: ["doctor", "nurse", "pathologist", "radiologist"] },
    { id: "appearance", label: "System UI", icon: Monitor, roles: ["all"] },
  ].filter(item => item.roles.includes("all") || item.roles.includes(user.role));

  const handleLogout = () => {
    localStorage.removeItem("hms_token");
    localStorage.removeItem("hms_user");
    window.location.href = "/login";
  };

  const toggleSetting = (key: string) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    saveSettings(updated);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
         <div className="flex items-center gap-10 relative z-10 transition-transform group-hover:-translate-x-2">
            <div className={`w-24 h-24 ${roleMeta.color} text-white rounded-[36px] flex items-center justify-center shadow-inner relative group-hover:rotate-6 transition-transform`}>
               <Settings size={40} strokeWidth={2.5} />
            </div>
            <div>
               <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2">My Settings</h2>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none flex items-center gap-2">
                  <Activity size={12} className="text-[#23408E]" /> Personal Node & Global Institutional Prefs
               </p>
            </div>
         </div>

         <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-4 md:pb-0 px-2 scrollbar-hide">
            {settingsItems.map((item) => (
               <button 
                  key={item.id}
                  onClick={() => setActiveSubTab(item.id)}
                  className={`px-8 py-4 rounded-[28px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 whitespace-nowrap ${
                     activeSubTab === item.id 
                     ? "bg-gray-900 text-white shadow-2xl shadow-black/10 scale-105" 
                     : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                  }`}
               >
                  <item.icon size={18} />
                  {item.label}
               </button>
            ))}
         </div>
         {isSaving && <div className="absolute bottom-2 right-10 text-[8px] font-black text-[#23408E] animate-pulse">SYNCING...</div>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Profile Card Summary */}
         <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-sm text-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-b from-[#23408E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative z-10">
                  <div className={`w-32 h-32 rounded-[48px] ${roleMeta.color} mx-auto mb-8 flex items-center justify-center text-5xl font-black text-white shadow-2xl transition-transform group-hover:scale-110`}>
                     {user.fullName ? user.fullName[0].toUpperCase() : "?"}
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-1">{user.fullName || "Healthcare Professional"}</h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-10">{roleMeta.tier}</p>
                  
                  <div className="space-y-4">
                     <button className="w-full py-5 rounded-[28px] bg-gray-50 text-gray-900 text-[10px] font-black uppercase tracking-widest border border-gray-100 hover:bg-black hover:text-white transition-all">
                        {user.role === 'patient' ? "Edit Health Identity" : "Edit Institutional CV"}
                     </button>
                     <button onClick={handleLogout} className="w-full py-5 rounded-[28px] bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all">
                        <LogOut size={16} /> Disconnect Session
                     </button>
                  </div>
               </div>
            </div>

            <div className="bg-[#23408E] p-10 rounded-[48px] text-white shadow-3xl relative overflow-hidden group">
               <div className="relative z-10">
                  <h4 className="text-sm font-black uppercase tracking-widest opacity-60 mb-8">Node Security</h4>
                  <div className="flex items-center gap-6 mb-10">
                     <Fingerprint size={48} className="text-white/40 group-hover:scale-110 transition-transform" />
                     <div>
                        <p className="text-xl font-black tracking-tight leading-none mb-1">Bio-Auth Active</p>
                        <p className="text-[10px] font-medium text-blue-100 opacity-60 uppercase">Tier 0 Encryption</p>
                     </div>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-400" style={{ width: settings.twoFactorAuth ? '100%' : '50%' }} />
                  </div>
               </div>
               <Cloud className="absolute -right-10 -bottom-10 opacity-10" size={200} />
            </div>
         </div>

         {/* Settings Content Area */}
         <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
               <motion.div 
                  key={activeSubTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="bg-white rounded-[56px] border border-gray-100 p-12 shadow-sm h-full"
               >
                  {activeSubTab === 'profile' && (
                     <div className="space-y-12">
                        <div className="border-b border-gray-100 pb-8 flex items-center justify-between">
                           <div>
                              <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase mb-2">Institutional Identity</h3>
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Medical Layer Verified Data</p>
                           </div>
                           <div className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${roleMeta.color} text-white`}>
                              {roleMeta.label}
                           </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           {[
                              { label: 'Full Legal Identity', value: user.fullName },
                              { label: 'Cloud Mail', value: user.email },
                              { label: user.role === 'patient' ? 'Primary Health Center' : 'Institutional Dept', value: user.hospitalId || "Global Cluster" },
                              { label: 'Current Role Access', value: user.role.replace('_', ' ').toUpperCase() },
                           ].map((item, i) => (
                              <div key={i} className="space-y-3">
                                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{item.label}</label>
                                 <div className="w-full px-8 py-5 bg-gray-50/50 rounded-[28px] text-sm font-black text-gray-900 border border-transparent hover:border-[#23408E]/10 transition-all shadow-inner">
                                    {item.value}
                                 </div>
                              </div>
                           ))}
                        </div>
                        <div className="pt-10 flex justify-end gap-4">
                           <button className="px-12 py-5 bg-[#23408E] text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:shadow-2xl hover:shadow-[#23408E]/20 transition-all border-b-4 border-blue-900 active:translate-y-1">
                              Update Global Node
                           </button>
                        </div>
                     </div>
                  )}

                  {activeSubTab === 'security' && (
                     <div className="space-y-12">
                        <div className="border-b border-gray-100 pb-8">
                           <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase mb-2">Authentication Engine</h3>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Encryption & Multi-Factor Guard</p>
                        </div>
                        <div className="space-y-6">
                           {[
                              { label: "Two-Factor Auth", status: settings.twoFactorAuth ? "Enabled" : "Disabled", type: settings.mfaType, key: 'twoFactorAuth' },
                              { label: "IP Restriction", status: settings.ipRestriction ? "Active" : "Standard", type: "Office/Hospital Range", key: 'ipRestriction' },
                              { label: "Session Expiry", status: "24 Hours", type: "Standard Protocol", key: 'none' },
                           ].map((s, i) => (
                              <div key={i} onClick={() => s.key !== 'none' && toggleSetting(s.key)} className="flex items-center justify-between p-8 bg-gray-50/50 rounded-[32px] border border-gray-100 hover:bg-white transition-all group cursor-pointer">
                                 <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                       <Lock size={20} className="text-[#23408E]" />
                                    </div>
                                    <div>
                                       <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest mb-1">{s.label}</p>
                                       <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest opacity-60 italic">{s.type}</p>
                                    </div>
                                 </div>
                                 <span className={`text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-full ${s.status === 'Disabled' ? 'bg-gray-200 text-gray-500' : 'bg-blue-50 text-[#23408E]'}`}>
                                    {s.status}
                                 </span>
                              </div>
                           ))}
                        </div>
                     </div>
                  )}

                  {activeSubTab === 'notifications' && (
                     <div className="space-y-12">
                         <div className="border-b border-gray-100 pb-8">
                           <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase mb-2">Alert Config</h3>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Messaging and Notification Control</p>
                        </div>
                        <div className="p-12 bg-gray-50 rounded-[48px] border border-gray-100">
                           <div className="flex items-center justify-between mb-8">
                              <div>
                                 <h4 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Master Alerts</h4>
                                 <p className="text-[10px] font-black text-gray-400 uppercase">Enable global sync notifications</p>
                              </div>
                              <button 
                                 onClick={() => toggleSetting('notifications')}
                                 className={`w-16 h-8 rounded-full transition-all relative ${settings.notifications ? 'bg-emerald-500' : 'bg-gray-300'}`}
                              >
                                 <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-all ${settings.notifications ? 'translate-x-8' : ''}`} />
                              </button>
                           </div>
                        </div>
                     </div>
                  )}

                  {activeSubTab === 'infrastructure' && (
                     <div className="space-y-10">
                        <div className="border-b border-gray-100 pb-8 flex items-center justify-between">
                           <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase">Cluster Topology</h3>
                           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                              <Activity size={12} className="animate-pulse" /> All Systems Nominal
                           </span>
                        </div>
                        <div className="space-y-6">
                           {[
                             { name: "Institutional API Node", status: "Running", load: "12%", icon: Zap, color: "text-blue-500" },
                             { name: "Hospital DB Vault", status: "Secure", load: "4%", icon: ShieldAlert, color: "text-emerald-500" },
                             { name: "Messaging Cluster", status: "Active", load: "62%", icon: Activity, color: "text-amber-500" },
                             { name: "Legacy Bridge", status: "Syncing", load: "2%", icon: Database, color: "text-violet-500" },
                           ].map((s, i) => (
                              <div key={i} className="flex items-center justify-between p-8 bg-gray-50/50 rounded-[32px] hover:bg-white transition-all border border-gray-50 hover:border-gray-100">
                                 <div className="flex items-center gap-6">
                                    <div className={`w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm ${s.color}`}>
                                       <s.icon size={24} />
                                    </div>
                                    <div>
                                       <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest leading-none mb-1">{s.name}</p>
                                       <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest opacity-60 italic">{s.status}</p>
                                    </div>
                                 </div>
                                 <div className="text-right">
                                    <p className="text-xl font-black text-gray-900">{s.load}</p>
                                    <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest">Load</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  )}

                  {activeSubTab === 'appearance' && (
                     <div className="space-y-12">
                        <div className="border-b border-gray-100 pb-8">
                           <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase">Visual Interface</h3>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Customize your medical workspace</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <button onClick={() => settings.theme !== 'light' && saveSettings({...settings, theme: 'light'})} className={`p-10 rounded-[48px] border-4 bg-white flex flex-col items-center gap-6 transition-all hover:shadow-2xl hover:scale-105 ${settings.theme === 'light' ? 'border-[#23408E]' : 'border-transparent'}`}>
                              <Sun size={48} className="text-[#23408E]" />
                              <span className="text-[10px] font-black uppercase tracking-widest">Clinical Light</span>
                           </button>
                           <button className="p-10 rounded-[48px] border border-gray-100 bg-gray-900/10 flex flex-col items-center gap-6 transition-all grayscale opacity-50 cursor-not-allowed">
                              <Moon size={48} className="text-gray-900" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Dark Mode (Coming Soon)</span>
                           </button>
                        </div>
                     </div>
                  )}
               </motion.div>
            </AnimatePresence>
         </div>
      </div>
   </div>
  );
}

