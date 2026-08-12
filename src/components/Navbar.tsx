"use client";

import { useState, useEffect } from "react";
import { useI18n } from "./I18nContext";
import Image from "next/image";

export default function Navbar() {
  const { lang, setLang, t, dir } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const languages: { code: typeof lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ar", label: "AR" },
    { code: "fr", label: "FR" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("hero")}>
            <Image
              src="/images/logo.jpg"
              alt="EGOS CODE"
              width={160}
              height={50}
              className="object-contain max-h-[45px] w-auto"
              priority
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo("hero")} className="text-white/80 hover:text-egos-cyan transition-colors font-medium">
              {t("nav.home")}
            </button>
            <button onClick={() => scrollTo("services")} className="text-white/80 hover:text-egos-cyan transition-colors font-medium">
              {t("nav.services")}
            </button>
            <button onClick={() => scrollTo("contact")} className="text-white/80 hover:text-egos-cyan transition-colors font-medium">
              {t("nav.contact")}
            </button>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-3 py-1 rounded-md text-sm font-semibold transition-all ${
                    lang === l.code
                      ? "bg-egos-cyan/20 text-egos-cyan border border-egos-cyan/30"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button onClick={() => scrollTo("contact")} className="btn-neon btn-neon-filled text-sm">
              {t("nav.getQuote")}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <div className={`hamburger ${mobileOpen ? "active" : ""}`} onClick={() => setMobileOpen(!mobileOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <div className="flex flex-col gap-6">
          <button onClick={() => scrollTo("hero")} className="text-xl text-white/80 hover:text-egos-cyan transition-colors text-left">
            {t("nav.home")}
          </button>
          <button onClick={() => scrollTo("services")} className="text-xl text-white/80 hover:text-egos-cyan transition-colors text-left">
            {t("nav.services")}
          </button>
          <button onClick={() => scrollTo("contact")} className="text-xl text-white/80 hover:text-egos-cyan transition-colors text-left">
            {t("nav.contact")}
          </button>
          <button onClick={() => scrollTo("contact")} className="btn-neon btn-neon-filled mt-4">
            {t("nav.getQuote")}
          </button>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-white/40 text-sm mb-3">{dir === "rtl" ? "اللغة" : "Language"}</p>
            <div className="flex gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    lang === l.code
                      ? "bg-egos-cyan/20 text-egos-cyan border border-egos-cyan/30"
                      : "text-white/50 hover:text-white border border-white/10"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-[999] md:hidden" onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}
