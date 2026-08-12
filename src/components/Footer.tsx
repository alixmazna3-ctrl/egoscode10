"use client";

import { useI18n } from "./I18nContext";
import Image from "next/image";

export default function Footer() {
  const { t, lang, setLang, dir } = useI18n();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    { url: "https://instagram.com/egoscode", icon: "fa-brands fa-instagram", glow: "social-icon-instagram" },
    { url: "https://www.facebook.com/profile.php?id=61592553782803", icon: "fa-brands fa-facebook", glow: "social-icon-facebook" },
    { url: "https://t.me/E_1_code", icon: "fa-brands fa-telegram", glow: "social-icon-telegram" },
    { url: "mailto:egocode48@gmail.com", icon: "fa-solid fa-envelope", glow: "social-icon-email" },
  ];

  const languages: { code: typeof lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ar", label: "AR" },
    { code: "fr", label: "FR" },
  ];

  return (
    <footer className="relative w-full bg-egos-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <Image
              src="/images/logo.jpg"
              alt="EGOS CODE"
              width={140}
              height={40}
              className="object-contain max-h-[40px] w-auto mb-4 mx-auto md:mx-0"
            />
            <p className="text-white/40 text-sm">{t("footer.copyright")}</p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-white/60 text-sm font-semibold mb-4 uppercase tracking-wider">
              {t("footer.quickLinks")}
            </h4>
            <div className="flex justify-center gap-6">
              <button onClick={() => scrollTo("hero")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">
                {t("nav.home")}
              </button>
              <button onClick={() => scrollTo("services")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">
                {t("nav.services")}
              </button>
              <button onClick={() => scrollTo("contact")} className="text-white/50 hover:text-egos-cyan transition-colors text-sm">
                {t("nav.contact")}
              </button>
            </div>
          </div>

          {/* Social & Language */}
          <div className="text-center md:text-right">
            <div className="flex justify-center md:justify-end gap-4 mb-4">
              {socialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target={link.url.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.url.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className={`text-xl ${link.glow} hover:scale-125 transition-transform`}
                >
                  <i className={link.icon} />
                </a>
              ))}
            </div>
            <div className="flex justify-center md:justify-end gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                    lang === l.code
                      ? "bg-egos-cyan/20 text-egos-cyan border border-egos-cyan/30"
                      : "text-white/40 hover:text-white border border-white/10"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-egos-cyan/30 to-transparent" />
    </footer>
  );
}
