import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiCpu,
  FiTerminal,
  FiActivity,
  FiChevronRight,
} from "react-icons/fi";
import { toast, Toaster } from "react-hot-toast";
import { adminService } from "../../services/adminService";

/**
 * MINT NAVIGATOR - OBSIDIAN EDITION
 * A high-security, deep-dark interface for Ministry Administrators.
 */

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState("");
  const [time, setTime] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Handshake Delay for "Security Feel"
      await new Promise((r) => setTimeout(r, 1200));

      const response = await adminService.login(credentials);
      localStorage.setItem("adminToken", response.token);
      localStorage.setItem("adminAuthenticated", "true");

      toast.success("BIOMETRIC MATCH: ACCESS GRANTED");

      const target =
        response.role === "feedback_analyst"
          ? "/feedback-analytics"
          : "/admin/dashboard";
      setTimeout(() => navigate(target), 1000);
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("PROTOCOL ERROR: UNAUTHORIZED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050810] flex items-center justify-center p-4 font-sans selection:bg-emerald-500 selection:text-white">
      <Toaster position="top-center" />

      {/* BACKGROUND ARCHITECTURE */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#0B1A35_0%,#050810_100%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        {/* Subtle Scanline */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,255,100,0.01)_50%)] bg-[length:100%_4px]"></div>
      </div>

      <div className="relative w-full max-w-5xl flex flex-col md:flex-row bg-[#0A0F1D] border border-white/5 rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
        {/* LEFT PANEL: SYSTEM STATUS (DARK STEALTH) */}
        <div className="hidden md:flex w-[380px] bg-[#0C1222] p-12 flex-col justify-between border-r border-white/5 relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/20"></div>

          <div className="space-y-12">
            <div className="flex gap-2">
              <div className="w-8 h-1 bg-[#078930] rounded-full"></div>
              <div className="w-8 h-1 bg-[#FCDD09] rounded-full opacity-50"></div>
              <div className="w-8 h-1 bg-[#DA121A] rounded-full opacity-50"></div>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
                  System_Time
                </p>
                <p className="text-emerald-500 font-mono text-2xl font-bold tracking-tighter">
                  {time}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/40 group cursor-default">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl group-hover:border-emerald-500/30 transition-colors">
                    <FiTerminal size={20} />
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest leading-none">
                    Terminal_01 //{" "}
                    <span className="text-emerald-500">Live</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/40">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                    <FiCpu size={20} />
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest leading-none">
                    Encryption //{" "}
                    <span className="text-blue-400">RSA_4096</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
              MINT <span className="text-emerald-500">NAV</span>
            </h1>
            <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em] mt-2 leading-relaxed">
              Federal Ministry of Innovation <br /> & Technology, Ethiopia
            </p>
          </div>
        </div>

        {/* RIGHT PANEL: LOGIN CONSOLE (DEEP DARK) */}
        <div className="flex-1 bg-[#0D1425] p-10 md:p-20 relative">
          {/* Subtle Decorative Bracket */}
          <div className="absolute top-0 right-0 p-8">
            <FiShield className="text-white/5 text-8xl" />
          </div>

          <div className="max-w-md mx-auto relative z-10">
            <header className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
                <FiActivity
                  className="text-emerald-500 animate-pulse"
                  size={12}
                />
                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                  Secure Entry Protocol
                </span>
              </div>
              <h2 className="text-4xl font-black text-white tracking-tight mb-2">
                Administrator
              </h2>
              <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
                Credentials Required
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* UID INPUT */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] ml-1">
                  Personnel_UID
                </label>
                <div
                  className={`relative flex items-center transition-all duration-500 border-b-2 bg-white/5 ${focused === "user" ? "border-emerald-500" : "border-white/10"}`}
                >
                  <div
                    className={`pl-5 transition-colors ${focused === "user" ? "text-emerald-500" : "text-white/20"}`}
                  >
                    <FiUser size={20} />
                  </div>
                  <input
                    type="text"
                    onFocus={() => setFocused("user")}
                    onBlur={() => setFocused("")}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
                        username: e.target.value,
                      })
                    }
                    className="w-full px-5 py-5 bg-transparent text-white font-bold placeholder:text-white/10 focus:outline-none"
                    placeholder="Enter Username"
                    required
                  />
                </div>
              </div>

              {/* PASSKEY INPUT */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] ml-1">
                  Access_Passkey
                </label>
                <div
                  className={`relative flex items-center transition-all duration-500 border-b-2 bg-white/5 ${focused === "pass" ? "border-emerald-500" : "border-white/10"}`}
                >
                  <div
                    className={`pl-5 transition-colors ${focused === "pass" ? "text-emerald-500" : "text-white/20"}`}
                  >
                    <FiLock size={20} />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    onFocus={() => setFocused("pass")}
                    onBlur={() => setFocused("")}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
                        password: e.target.value,
                      })
                    }
                    className="w-full px-5 py-5 bg-transparent text-white font-bold tracking-[0.4em] placeholder:text-white/10 focus:outline-none"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="pr-5 text-white/20 hover:text-white transition-colors"
                  >
                    {showPassword ? (
                      <FiEyeOff size={20} />
                    ) : (
                      <FiEye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* ACTION BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full relative overflow-hidden bg-emerald-600 hover:bg-emerald-500 text-white py-6 rounded-xl font-black text-xs uppercase tracking-[0.5em] transition-all transform active:scale-[0.98] shadow-[0_20px_50px_rgba(16,185,129,0.2)] disabled:opacity-50"
              >
                <div className="flex items-center justify-center gap-3">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      EXECUTE_INITIALIZATION{" "}
                      <FiChevronRight className="text-lg" />
                    </>
                  )}
                </div>
              </button>
            </form>

            <footer className="mt-16 flex items-center justify-between text-[9px] font-black text-white/10 uppercase tracking-[0.3em]">
              <span>Log_Session: 8080</span>
              <span>Port_Root: Secure</span>
              <span className="text-emerald-500/20 underline cursor-pointer hover:text-emerald-500 transition-colors">
                Emergency Reset
              </span>
            </footer>
          </div>
        </div>
      </div>

      {/* GLOBAL METADATA */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/10 text-[9px] font-black uppercase tracking-[1em] pointer-events-none">
        Authorized_Access_Only
      </div>
    </div>
  );
};

export default AdminLogin;
