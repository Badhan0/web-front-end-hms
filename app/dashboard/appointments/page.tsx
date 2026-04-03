"use client";

import React, { useEffect, useState } from "react";
import RoleDashboard from "@/components/dashboard/RoleDashboard";
import { useRouter } from "next/navigation";

export default function AppointmentsMainframePage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("hms_user");
    if (!savedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(savedUser));
  }, [router]);

  if (!user) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <RoleDashboard user={user} defaultTab="appointments" /> 
    </div>
  );
}
