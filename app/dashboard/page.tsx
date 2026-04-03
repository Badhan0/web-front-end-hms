"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Role-based Dashboards
import SuperAdminDashboard from "@/components/dashboard/SuperAdminDashboard";
import HospitalAdminDashboard from "@/components/dashboard/HospitalAdminDashboard";
import DoctorDashboard from "@/components/dashboard/DoctorDashboard";
import NurseDashboard from "@/components/dashboard/NurseDashboard";
import PharmacistDashboard from "@/components/dashboard/PharmacistDashboard";
import ReceptionistDashboard from "@/components/dashboard/ReceptionistDashboard";
import PathologistDashboard from "@/components/dashboard/PathologistDashboard";
import RadiologistDashboard from "@/components/dashboard/RadiologistDashboard";
import AccountantDashboard from "@/components/dashboard/AccountantDashboard";
import PatientDashboard from "@/components/dashboard/PatientDashboard";
import GenericDashboard from "@/components/dashboard/GenericDashboard";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("hms_user");
    if (!savedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(savedUser));
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 border-4 border-[#23408E]/10 border-t-[#23408E] rounded-full animate-spin" />
        <p className="text-xs font-black text-[#23408E] uppercase tracking-widest animate-pulse">Authenticating Portal Access...</p>
      </div>
    );
  }

  // Primary Role Router
  const renderDashboard = () => {
    const roleMap: any = {
      super_admin: <SuperAdminDashboard />,
      admin: <HospitalAdminDashboard />,
      doctor: <DoctorDashboard user={user} />,
      nurse: <NurseDashboard user={user} />,
      pharmacist: <PharmacistDashboard user={user} />,
      receptionist: <ReceptionistDashboard user={user} />,
      pathologist: <PathologistDashboard user={user} />,
      radiologist: <RadiologistDashboard user={user} />,
      accountant: <AccountantDashboard user={user} />,
      patient: <PatientDashboard user={user} />,
    };

    return roleMap[user.role] || <GenericDashboard user={user} />;
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {renderDashboard()}
    </div>
  );
}
