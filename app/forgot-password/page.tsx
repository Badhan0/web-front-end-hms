"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  KeyRound, 
  ArrowLeft, 
  Mail, 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle2,
  Lock
} from "lucide-react";
import { API_ENDPOINTS } from "@/lib/apiConfig";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState(1); // 1: Email, 2: Reset

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Password reset failed.");
      }

      setMessage("Password updated successfully. You can now login with your new credentials.");
      setStep(3); // Success step
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-[40px] shadow-2xl shadow-[#23408E]/10 p-10 relative overflow-hidden">
          {/* Top Branding Bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#23408E] to-[#ADC2BF]" />
          
          <div className="mb-10 text-center">
            <div className="w-16 h-16 bg-[#23408E]/5 rounded-3xl flex items-center justify-center text-[#23408E] mx-auto mb-6 shadow-inner border border-[#23408E]/10">
              <KeyRound size={28} strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl font-black text-[#23408E] tracking-tight">Access Recovery</h1>
            <p className="text-gray-400 text-sm mt-1 font-medium italic">Nexus Health Security Protocol</p>
          </div>

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <p className="text-center text-gray-500 text-sm mb-8 leading-relaxed">
                Confirm your registered hospital email address to begin the identification sequence.
              </p>
              <div className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-black text-[#23408E] ml-1 uppercase tracking-widest opacity-60">Verified Personnel Email</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#23408E] transition-colors" size={18} />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Doctor/Admin/Staff ID"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] outline-none transition-all text-sm font-sans"
                    />
                  </div>
                </div>
                <button
                  onClick={() => email ? setStep(2) : setError("Email is required")}
                  className="w-full bg-[#23408E] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl hover:shadow-[#23408E]/40 active:scale-[0.98] transition-all"
                >
                  Verify Identity
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleReset} className="space-y-6">
              <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl mb-4">
                <ShieldCheck size={20} className="text-blue-600" />
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-tight">Identity Confirmed: {email}</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5 text-left text-left">
                  <label className="text-[10px] font-black text-[#23408E] ml-1 uppercase tracking-widest opacity-60">Secure Reset Code (New Password)</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Define new security key"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#F8FAFC] border border-[#23408E]/10 focus:bg-white outline-none transition-all text-sm font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-black text-[#23408E] ml-1 uppercase tracking-widest opacity-60">Validate Security Key</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat security key"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#F8FAFC] border border-[#23408E]/10 focus:bg-white outline-none transition-all text-sm font-sans"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-500 rounded-xl text-xs font-bold border border-red-100 animate-shake">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#23408E] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl hover:shadow-[#23408E]/40 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isLoading ? "Encrypting..." : "Protocol Override: Update Password"}
              </button>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8">
              <div className="w-20 h-20 bg-green-500 text-white rounded-[28px] flex items-center justify-center mx-auto shadow-xl shadow-green-500/20">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-gray-900 leading-none">Access Restored</h3>
                <p className="text-gray-400 text-sm font-medium">Your credentials have been successfully updated in the HMS mainframe.</p>
              </div>
              <Link 
                href="/login" 
                className="block w-full bg-[#23408E] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl transition-all"
              >
                Authorize Login
              </Link>
            </motion.div>
          )}

          <div className="mt-10 flex items-center justify-center">
            <Link 
              href="/login" 
              className="group flex items-center gap-2 text-[10px] font-black text-[#ADC2BF] hover:text-[#23408E] uppercase tracking-widest transition-all"
            >
              <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Authorization
            </Link>
          </div>
        </div>
      </motion.div>
      
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both; }
      `}</style>
    </div>
  );
}
