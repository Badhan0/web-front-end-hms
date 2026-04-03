"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LogIn, Globe, Mail, Eye, EyeOff, ShieldCheck, Heart } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { API_ENDPOINTS } from "@/lib/apiConfig";
import { auth } from "@/lib/firebase";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const successMessage = searchParams.get("message");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      console.log("Login success:", data);
      localStorage.setItem("hms_user", JSON.stringify(data.user));
      localStorage.setItem("hms_token", data.token); // Secure JWT
      router.push("/dashboard");
    } catch (err: any) {
      if (err.status === 403) {
        setError("PENDING APPROVAL: Your hospital access is currently being reviewed by the Admin.");
      } else {
        setError(err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError("");
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if this Google user exists in our MongoDB system
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: user.email, 
          isSocial: true // Flag to backend to skip password check
        }),
      });

      const data = await response.json();

      if (response.status === 404 || (response.status === 401 && data.error === 'User not found')) {
        // User not found in MongoDB, redirect to signup
        router.push(`/signup?email=${encodeURIComponent(user.email || "")}&name=${encodeURIComponent(user.displayName || "")}`);
        return;
      }

      if (response.status === 403) {
        setError("PENDING APPROVAL: Your hospital access is currently being reviewed by the Admin.");
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      console.log("Google login success:", data);
      localStorage.setItem("hms_user", JSON.stringify(data.user));
      localStorage.setItem("hms_token", data.token); // Secure JWT
      router.push("/dashboard");
    } catch (err: any) {
      console.error("Firebase Login Error:", err);
      setError(err.message || "Unable to authorize with Google.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#ADC2BF]/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#23408E]/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#ADC2BF]/20"
      >
        <div className="p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#23408E] rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#23408E]">NEXUS <span className="text-[#ADC2BF]">HEALTH</span></h1>
            <p className="text-gray-500 mt-2 font-medium">Safe access to healthcare systems</p>
          </div>

          {successMessage && (
            <div className="mb-6 bg-emerald-50 text-emerald-600 p-4 rounded-xl text-xs font-bold border border-emerald-100">
              {successMessage}
            </div>
          )}

          {error && (
            <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold border border-red-100 animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#23408E] ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#23408E] transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@hospital.com"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] focus:ring-4 focus:ring-[#23408E]/10 outline-none transition-all text-[#23408E]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-semibold text-[#23408E]">Password</label>
                <Link href="/forgot-password" title="Reset your password" className="text-xs font-bold text-[#ADC2BF] hover:text-[#23408E] transition-colors">Forgot Password?</Link>
              </div>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-4 rounded-xl bg-[#F8FAFC] border border-transparent focus:bg-white focus:border-[#23408E] focus:ring-4 focus:ring-[#23408E]/10 outline-none transition-all text-[#23408E]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#23408E] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-[#23408E] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#1a306b] hover:shadow-lg active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {isLoading ? "Signing In..." : "Sign In"} <LogIn size={20} />
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase">
              <span className="bg-white px-4 text-gray-400">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-[#ADC2BF]/50 transition-all active:scale-[0.98]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-sm font-bold text-gray-600">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-[#ADC2BF]/50 transition-all active:scale-[0.98]">
              <Globe className="w-5 h-5 text-gray-800" />
              <span className="text-sm font-bold text-gray-600">Browse</span>
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            New to Nexus Health? {" "}
            <Link href="/signup" className="text-[#23408E] font-bold hover:underline">Create an account</Link>
          </p>
        </div>

        <div className="bg-[#ADC2BF]/10 p-6 flex items-center justify-center gap-2">
          <Heart size={16} className="text-[#ED1B24]" />
          <p className="text-xs font-bold text-[#23408E]/70 uppercase tracking-widest">Medical Grade Security Standards</p>
        </div>
      </motion.div>
    </div>
  );
}
