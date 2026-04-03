"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Activity, 
  FlaskConical, 
  Pill, 
  CreditCard,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  LogOut,
  Stethoscope,
  Heart
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("hms_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("hms_user");
    router.push("/login");
  };

  if (!user) return null;

  const roleLabels: any = {
    super_admin: "Super Admin",
    admin: "Hospital Admin",
    doctor: "Medical Doctor",
    nurse: "Nursing Staff",
    receptionist: "Front Desk",
    pharmacist: "Pharmacist",
    pathologist: "Pathology",
    radiologist: "Radiology",
    accountant: "Accounts",
    patient: "Patient Portal",
  };

  const menuItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["all"] },
    { href: "/dashboard/approvals", label: "Access Requests", icon: UserCheck, roles: ["admin", "super_admin"] },
    { href: "/dashboard/users", label: "User Management", icon: ShieldCheck, roles: ["super_admin"] },
    { href: "/dashboard/patients", label: "Patient Records", icon: Users, roles: ["doctor", "nurse", "receptionist", "admin", "super_admin"] },
    { href: "/dashboard/appointments", label: "Appointments", icon: Calendar, roles: ["doctor", "nurse", "receptionist", "patient"] },
    { href: "/dashboard/lab", label: "Laboratory", icon: FlaskConical, roles: ["pathologist", "doctor", "super_admin"] },
    { href: "/dashboard/pharmacy", label: "Pharmacy", icon: Pill, roles: ["pharmacist", "doctor", "super_admin"] },
    { href: "/dashboard/finance", label: "Billing & Finance", icon: CreditCard, roles: ["accountant", "admin", "super_admin", "patient"] },
    { href: "/dashboard/radiology", label: "Radiology", icon: Search, roles: ["radiologist", "doctor", "super_admin"] },
    { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["all"] },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes("all") || item.roles.includes(user.role)
  );

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 z-30 shadow-[4px_0_24px_rgba(0,0,0,0.02)] font-sans">
      {/* Header */}
      <div className="h-20 flex items-center px-6 border-b border-gray-50 bg-gradient-to-r from-[#23408E]/10 to-transparent">
        <span className="text-xl font-bold tracking-tight text-[#23408E]">
          NEXUS<span className="font-light text-[#ADC2BF]">HEALTH</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-1.5 overflow-y-auto custom-scrollbar">
        {filteredMenu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all group ${
              pathname === item.href
                ? "bg-[#23408E] text-white shadow-lg shadow-[#23408E]/20"
                : "text-gray-500 hover:bg-[#23408E]/5 hover:text-[#23408E]"
            }`}
          >
            <item.icon size={20} className={`mr-3 ${pathname === item.href ? "text-white" : "text-gray-400 group-hover:text-[#23408E]"}`} />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* User Logic */}
      <div className="p-4 border-t border-gray-50 bg-[#F8FAFC]">
        <div className="flex items-center gap-3 mb-4 p-2 rounded-xl bg-white border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#23408E]/5 flex items-center justify-center text-[#23408E] font-bold border border-[#23408E]/10 shadow-inner">
            {user.fullName.substring(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-gray-900 truncate uppercase tracking-tight">{user.fullName}</div>
            <div className="text-[10px] text-[#ADC2BF] font-extrabold uppercase tracking-widest">{roleLabels[user.role] || user.role}</div>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <LogOut size={16} /> Logout System
        </button>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </aside>
  );
}
