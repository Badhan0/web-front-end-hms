"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, 
  Mail, 
  Eye, 
  EyeOff, 
  ChevronRight, 
  Building2, 
  User, 
  Stethoscope, 
  Briefcase, 
  Microscope, 
  Pill, 
  CreditCard,
  Contact,
  ShieldCheck,
  Search
} from "lucide-react";

const ROLES = [
  { id: "patient", name: "Patient", icon: <User size={18} />, color: "bg-blue-500", desc: "Access your medical records and appointments" },
  { id: "doctor", name: "Doctor", icon: <Stethoscope size={18} />, color: "bg-indigo-600", desc: "Manage patient care, EMR, and prescriptions" },
  { id: "nurse", name: "Nurse", icon: <Heart size={18} />, color: "bg-red-500", desc: "Monitor vitals and medication administration" },
  { id: "admin", name: "Hospital Admin", icon: <ShieldCheck size={18} />, color: "bg-gray-800", desc: "Full hospital operations management" },
  { id: "receptionist", name: "Receptionist", icon: <Contact size={18} />, color: "bg-teal-500", desc: "Front desk billing and patient registration" },
  { id: "pharmacist", name: "Pharmacist", icon: <Pill size={18} />, color: "bg-emerald-600", desc: "Stock management and medication logic" },
  { id: "pathologist", name: "Pathologist", icon: <Microscope size={18} />, color: "bg-purple-600", desc: "Laboratory test results and pathology reports" },
  { id: "radiologist", name: "Radiologist", icon: <Search size={18} />, color: "bg-amber-600", desc: "Imaging, scans, and radiology findings" },
  { id: "accountant", name: "Accountant", icon: <CreditCard size={18} />, color: "bg-cyan-600", desc: "Financial billing, insurance, and payroll" },
  { id: "super_admin", name: "Super Admin", icon: <Briefcase size={18} />, color: "bg-slate-900", desc: "Root system access / Multiple hospitals" },
];

import { Heart } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { API_ENDPOINTS } from "@/lib/apiConfig";

export default function SignupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Pre-fill fields from Google login if available
  const [formData, setFormData] = useState({
    fullName: searchParams.get("name") || "",
    email: searchParams.get("email") || "",
    password: "",
    hospitalId: ""
  });

  const handleNext = () => setStep(2);
  const handleBack = () => {
    setStep(1);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.SIGNUP, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: selectedRole
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Signup failed");
      }

      console.log("Signup success:", data);
      router.push("/login?message=Signup successful! Please login.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-30 select-none pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#ADC2BF] to-[#23408E] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#23408E] to-transparent rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-2xl bg-white rounded-[40px] shadow-2xl border border-white/40 backdrop-blur-sm overflow-hidden"
      >
        <div className="flex flex-col md:flex-row h-full min-h-[600px]">
          {/* Sidebar Info */}
          <div className="hidden md:flex md:w-1/3 bg-[#23408E] p-10 flex-col justify-between text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center mb-6">
                  <UserPlus size={24} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4 leading-tight">Join the Network</h2>
                <p className="text-white/70 text-sm leading-relaxed">Secure your professional workspace within the Nexus Health integrated ecosystem.</p>
             </div>
             <div className="relative z-10 mt-12 space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#ADC2BF]" />
                   <p className="text-xs font-semibold uppercase tracking-wider opacity-60">Verified Credentials</p>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#ADC2BF]" />
                   <p className="text-xs font-semibold uppercase tracking-wider opacity-60">HIPAA Compliant</p>
                </div>
             </div>
             {/* Decorative SVG */}
             <svg className="absolute bottom-[-50px] left-[-30px] opacity-10 text-white w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
             </svg>
          </div>

          {/* Form Area */}
          <div className="flex-1 p-8 md:p-12">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2 text-xs font-bold text-[#23408E]/40 uppercase tracking-widest">
                <span className={step === 1 ? "text-[#23408E]" : ""}>Role</span>
                <ChevronRight size={12} />
                <span className={step === 2 ? "text-[#23408E]" : ""}>Setup</span>
              </div>
              <Link href="/login" className="text-xs font-bold text-[#ADC2BF] hover:text-[#23408E] transition-colors">ALREADY REGISTERED?</Link>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col"
                >
                  <h3 className="text-2xl font-extrabold text-[#23408E] mb-2">Select Your Role</h3>
                  <p className="text-gray-500 text-sm mb-6">Choose how you will interact with the system.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar pb-6">
                    {ROLES.map((role) => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-4 rounded-2xl border transition-all text-left flex flex-col gap-2 ${
                          selectedRole === role.id 
                            ? "border-[#23408E] bg-[#23408E]/5 ring-2 ring-[#23408E]/10 shadow-md" 
                            : "border-gray-100 hover:border-[#ADC2BF]/50 hover:bg-gray-50"
                        }`}
                      >
                        <div className={`p-2 rounded-lg w-fit text-white ${role.color}`}>
                          {role.icon}
                        </div>
                        <div>
                          <p className="font-bold text-[#23408E] text-[15px]">{role.name}</p>
                          <p className="text-[11px] text-gray-500 font-medium leading-tight line-clamp-2">{role.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                     <button
                        disabled={!selectedRole}
                        onClick={handleNext}
                        className="w-full py-4 rounded-2xl bg-[#23408E] text-white font-bold flex items-center justify-center gap-2 disabled:opacity-30 disabled:grayscale transition-all hover:bg-[#1a306b] hover:shadow-xl active:scale-95"
                      >
                        Continue to Step 2 <ChevronRight size={18} />
                      </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                     <h3 className="text-2xl font-extrabold text-[#23408E]">Basic Information</h3>
                     <button onClick={handleBack} className="text-xs font-bold text-[#ADC2BF] hover:text-[#23408E]">Change Role</button>
                  </div>

                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold border border-red-100 animate-shake">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#23408E] ml-1 uppercase opacity-60">Full Name</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#23408E] transition-colors" size={18} />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          placeholder="John Doe"
                          className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#23408E] ml-1 uppercase opacity-60">Professional Email</label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#23408E] transition-colors" size={18} />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="j.doe@hospital.com"
                          className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#23408E] ml-1 uppercase opacity-60">
                        {searchParams.get("email") ? "Confirm Password" : "Create Password"}
                      </label>
                      <div className="relative group">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          placeholder={searchParams.get("email") ? "Set a secondary password" : "Min. 8 characters"}
                          className="w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] outline-none transition-all text-sm font-sans"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#23408E] transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    {selectedRole !== 'patient' && selectedRole !== 'super_admin' && (
                       <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#23408E] ml-1 uppercase opacity-60">Hospital Identifier</label>
                        <div className="relative group">
                           <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#23408E] transition-colors" size={18} />
                           <input
                            type="text"
                            required
                            value={formData.hospitalId}
                            onChange={(e) => setFormData({...formData, hospitalId: e.target.value})}
                            placeholder="HN-1234-XX"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] outline-none transition-all text-sm"
                          />
                        </div>
                      </div>
                    )}

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 rounded-2xl bg-[#23408E] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#1a306b] hover:shadow-xl active:scale-95 transition-all disabled:opacity-50"
                      >
                        {isLoading ? "Creating Account..." : "Create My Account"} <UserPlus size={18} />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ADC2BF;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #23408E;
        }
      `}</style>
    </div>
  );
}
