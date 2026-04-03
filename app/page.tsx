import { cookies } from "next/headers";
import Link from "next/link";

export default async function LandingPage() {
  const cookieStore = await cookies();

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#23408E] font-sans overflow-hidden relative selection:bg-[#ADC2BF] selection:text-[#23408E]">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[#ADC2BF]/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#23408E]/5 blur-3xl" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="space-y-8 max-w-5xl animate-fade-in-up">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#ADC2BF]/30 text-sm font-semibold text-[#23408E] shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ED1B24] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ED1B24]"></span>
            </span>
            System Operational • v2026.02
          </div>

          <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter text-[#23408E] leading-tight">
            NEXUS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#23408E] to-[#ADC2BF]">HEALTH</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Integrated Digital Ecosystem for Modern Healthcare.
            <br />
            <span className="text-sm font-medium opacity-70">Node.js 24 • Next.js 16 • React Native 0.84</span>
          </p>

          <div className="pt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/login"
              className="group relative px-10 py-5 rounded-2xl bg-[#23408E] text-white font-bold text-xl transition-all shadow-xl hover:shadow-2xl hover:bg-[#1a306b] hover:scale-105 active:scale-95"
            >
              Sign In
              <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#ADC2BF] to-[#23408E] blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            </Link>
            <Link
              href="/signup"
              className="px-10 py-5 rounded-2xl border-2 border-[#23408E] text-[#23408E] font-bold text-xl transition-all hover:bg-[#23408E] hover:text-white hover:scale-105 active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-8 w-full text-center text-gray-400 text-sm">
        <p>Restricted Access • Clinical Staff Only • HIPAA Compliant</p>
      </footer>
    </div>
  );
}
