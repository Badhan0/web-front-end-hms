"use client";

import React, { useEffect, useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Bell, Search, ShieldCheck } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("hms_user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const roleLabels: any = {
      super_admin: "System Administrator",
      admin: "Hospital HQ Dashboard",
      doctor: "Medical Unit",
      nurse: "Patient Care",
      receptionist: "Front Desk Operations",
      pharmacist: "Pharmacy Management",
      pathologist: "Laboratory Services",
      radiologist: "Radiology & Imaging",
      accountant: "Financial Oversight",
      patient: "My Health Profile",
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans">
            <Sidebar />
            <div className="pl-64 transition-all duration-300">
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-8 bg-[#23408E] rounded-full" />
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                                {user ? roleLabels[user.role] : "Dashboard Overview"}
                            </h2>
                            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest -mt-1">
                                Nexus Health Integrated System
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden lg:flex items-center bg-gray-50 border border-gray-100 rounded-full px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-[#23408E]/10 transition-all">
                            <Search size={16} className="text-gray-400 mr-2" />
                            <input 
                                type="text" 
                                placeholder="Search records..." 
                                className="bg-transparent border-none outline-none text-xs w-full"
                            />
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <button className="relative w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#23408E]/5 hover:text-[#23408E] transition-all">
                                <Bell size={20} />
                                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm" />
                            </button>
                            <div className="w-px h-6 bg-gray-100 mx-1" />
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-100 transition-all cursor-default">
                                <ShieldCheck size={16} className="text-green-600" />
                                <span className="text-[10px] font-bold text-green-700 tracking-tighter uppercase">Verified Session</span>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="p-10 max-w-7xl mx-auto">
                    {children}
                </main>
            </div>
            
            <style jsx global>{`
              @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap');
              body { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}</style>
        </div>
    );
}
