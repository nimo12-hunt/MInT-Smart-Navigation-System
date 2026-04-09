import React from "react";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiShield,
  FiZap,
} from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0F172A] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Identity Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <FiZap className="text-white text-xl" />
              </div>
              <span className="font-black text-2xl text-white tracking-tighter">
                MINT <span className="text-emerald-500">NAV</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              The official digital orientation and indoor navigation gateway for
              the Ministry of Innovation and Technology. Driving digital
              transformation through accessible infrastructure.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-[#0F172A] transition-all duration-300"
              >
                <FiTwitter />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-[#0F172A] transition-all duration-300"
              >
                <FiFacebook />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-[#0F172A] transition-all duration-300"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-8">
              System Directory
            </h4>
            <ul className="space-y-4">
              {[
                "Departments",
                "Public Services",
                "Floor Maps",
                "Staff Directory",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-slate-400 hover:text-emerald-400 text-sm font-bold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500/20 rounded-full group-hover:bg-emerald-400 transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-8">
              Governance
            </h4>
            <ul className="space-y-4">
              {[
                "Privacy Protocol",
                "Terms of Access",
                "Security Policy",
                "Help Desk",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-slate-400 hover:text-blue-400 text-sm font-bold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500/20 rounded-full group-hover:bg-blue-400 transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters Info */}
          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-6">
              Headquarters
            </h4>
            <div className="space-y-5">
              <div className="flex gap-4">
                <FiMapPin className="text-emerald-500 mt-1 shrink-0" />
                <p className="text-sm text-slate-300 font-medium leading-snug">
                  Lisie G/Mariam St,
                  <br />
                  Arada Sub-City,
                  <br />
                  Addis Ababa, Ethiopia
                </p>
              </div>
              <div className="flex items-center gap-4">
                <FiPhone className="text-emerald-500 shrink-0" />
                <p className="text-sm text-slate-300 font-medium">
                  +251 11 126 5737
                </p>
              </div>
              <div className="flex items-center gap-4">
                <FiMail className="text-emerald-500 shrink-0" />
                <p className="text-sm text-slate-300 font-medium">
                  contact@mint.gov.et
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Precision Analytics Style */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
              © {currentYear} Ministry of Innovation & Technology
            </p>
            <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <FiShield className="text-emerald-500 text-xs" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                Secure Data Hub
              </span>
            </div>
          </div>

          {/* National Identity Flags - Ultra Slim */}
          <div className="flex gap-1.5 p-1 bg-white/5 rounded-lg border border-white/5">
            <div className="w-6 h-3 bg-[#009739] rounded-sm"></div>
            <div className="w-6 h-3 bg-[#FFD700] rounded-sm"></div>
            <div className="w-6 h-3 bg-[#EF3340] rounded-sm"></div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
              Powered by
            </span>
            <span className="text-[10px] font-black text-white uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">
              MINT Tech-Core
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
