import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiGlobe,
  FiCompass,
  FiMapPin,
  FiChevronDown,
  FiCheck,
} from "react-icons/fi";
import { useLanguage } from "../../hooks/useLanguage";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "am", label: "አማርኛ", flag: "🇪🇹" },
  { code: "om", label: "Oromoo", flag: "🇪🇹" },
  { code: "so", label: "Soomaali", flag: "🇸🇴" },
  { code: "ti", label: "ትግርኛ", flag: "🇪🇹" },
];

const NAV_ITEMS = [
  {
    path: "/",
    label: "Home",
    icon: "🏠",
    activeColor: "from-emerald-500 to-emerald-600",
  },
  {
    path: "/departments",
    label: "Departments",
    icon: "🏢",
    activeColor: "from-cyan-500 to-blue-600",
  },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-[100] bg-[#0F172A]/85 backdrop-blur-2xl border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      {/* National Identity Bar - Precision Grade */}
      <div className="h-[2.5px] flex w-full opacity-90">
        <div className="flex-1 bg-[#009739]"></div>
        <div className="flex-1 bg-[#FFD700]"></div>
        <div className="flex-1 bg-[#EF3340]"></div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section - Tech Branding */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-600 rounded-2xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:shadow-emerald-500/50 transition-all duration-500 group-hover:rotate-6 border border-white/10">
                <FiCompass className="text-2xl group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-[3px] border-[#0F172A] animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl text-white tracking-tighter leading-none">
                MINT <span className="text-emerald-500">NAV</span>
              </span>
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] mt-1">
                Strategic Systems
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Advanced Pill Style */}
          <nav className="hidden lg:flex items-center bg-white/5 p-1.5 rounded-2xl border border-white/5 space-x-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    relative px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300
                    flex items-center gap-3 group overflow-hidden
                    ${active ? `bg-gradient-to-r ${item.activeColor} text-[#0F172A] shadow-lg shadow-emerald-500/20 scale-[1.02]` : "text-slate-400 hover:text-white hover:bg-white/5"}
                  `}
                >
                  <span
                    className={`text-lg ${active ? "opacity-100" : "opacity-60 group-hover:scale-125 group-hover:opacity-100 transition-all"}`}
                  >
                    {item.icon}
                  </span>
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}

            <div className="h-6 w-[1px] bg-white/10 mx-2"></div>

            {/* Premium Wayfinding Badge */}
            <div
              className="relative px-5 py-2.5 bg-slate-900 rounded-xl border border-emerald-500/20 flex items-center gap-3 group cursor-default
                        shadow-lg shadow-emerald-500/5 group-hover:shadow-emerald-500/15 transition-all duration-300"
            >
              {/* Subtle gradient overlay for premium feel */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 rounded-xl"></div>
              <FiMapPin className="text-emerald-400 z-10" />
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest z-10">
                header.find your way
              </span>
            </div>
          </nav>

          {/* RIGHT SECTION: PREMIUM DROPDOWN */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                aria-haspopup="listbox"
                aria-expanded={isLangOpen}
                className="flex items-center gap-3 bg-slate-900 border border-white/10 px-5 py-3 rounded-xl transition-all hover:border-emerald-500/40 group active:scale-95"
              >
                <FiGlobe className="text-emerald-400 group-hover:rotate-180 transition-transform duration-700" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
                  {language}
                </span>
                <FiChevronDown
                  className={`text-slate-500 transition-transform duration-500 ${isLangOpen ? "rotate-180 text-emerald-400" : ""}`}
                />
              </button>

              {/* Dropdown Overlay Menu - Futuristic Glass */}
              {isLangOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsLangOpen(false)}
                  ></div>

                  <div className="absolute right-0 mt-4 w-64 bg-[#0F172A] border border-white/10 rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-20 overflow-hidden py-3 animate-in fade-in slide-in-from-top-4 backdrop-blur-3xl">
                    <div className="px-5 py-2 mb-2">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">
                        System Locale / ቋንቋ
                      </p>
                    </div>

                    <div className="px-2 space-y-1">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            changeLanguage(lang.code);
                            setIsLangOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-4 py-4 rounded-xl transition-all ${
                            language === lang.code
                              ? "bg-emerald-500 text-[#0F172A]"
                              : "text-slate-300 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <span className="text-2xl filter drop-shadow-md">
                              {lang.flag}
                            </span>
                            <span className="font-bold text-xs uppercase tracking-widest">
                              {lang.label}
                            </span>
                          </div>
                          {language === lang.code && (
                            <FiCheck className="text-lg animate-pulse" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Button - Minimalist */}
            <button
              className="lg:hidden w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 transition-all flex items-center justify-center border border-white/10 text-white"
              aria-label="Toggle Menu"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <FiX className="text-2xl" />
              ) : (
                <FiMenu className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Content - Advanced Slide */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-white/5 animate-in slide-in-from-top-8 duration-500">
            <nav className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
                    isActive(item.path)
                      ? `bg-gradient-to-r ${item.activeColor} text-[#0F172A] font-black`
                      : "text-slate-400 bg-white/5"
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="uppercase tracking-widest text-xs font-black">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* --- DO NOT TOUCH: HIDDEN TRANSLATE ELEMENTS --- */}
      <div
        id="google_translate_element"
        style={{ visibility: "hidden", position: "absolute", top: "-9999px" }}
      ></div>

      <style>{`
        .goog-te-banner-frame, .goog-te-balloon-frame, .goog-te-gadget-icon,
        .goog-te-gadget-simple img, .skiptranslate, #goog-gt-tt { 
          display: none !important; 
        }
        body { top: 0px !important; }
        .goog-te-gadget { color: transparent !important; font-size: 0 !important; }
      `}</style>
    </header>
  );
};

export default Header;
