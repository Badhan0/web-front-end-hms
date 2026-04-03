"use client";

import React from "react";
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

export default function RoleDashboard({ user, defaultTab }: { user: any, defaultTab?: string }) {
  if (!user) return null;

  const roleMap: any = {
    super_admin: <SuperAdminDashboard user={user} defaultTab={defaultTab} />,
    admin: <HospitalAdminDashboard user={user} defaultTab={defaultTab} />,
    doctor: <DoctorDashboard user={user} defaultTab={defaultTab} />,
    nurse: <NurseDashboard user={user} defaultTab={defaultTab} />,
    pharmacist: <PharmacistDashboard user={user} defaultTab={defaultTab} />,
    receptionist: <ReceptionistDashboard user={user} defaultTab={defaultTab} />,
    pathologist: <PathologistDashboard user={user} defaultTab={defaultTab} />,
    radiologist: <RadiologistDashboard user={user} defaultTab={defaultTab} />,
    accountant: <AccountantDashboard user={user} defaultTab={defaultTab} />,
    patient: <PatientDashboard user={user} defaultTab={defaultTab} />,
  };

  return roleMap[user.role] || <GenericDashboard user={user} />;
}
