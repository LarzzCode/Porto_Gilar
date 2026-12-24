import { Link } from "react-router-dom";
import { ArrowLeft, Languages, Search } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const SubpageTopBar = ({ backTo = "/", backState, backLabel, extraActions = null }) => {
  const { isId, language, toggleLanguage } = useLanguage();

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:command-palette"));
  };

  return (
    <div className="print:hidden mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3">
      <Link
        to={backTo}
        state={backState}
        className="group min-h-[44px] inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-medium"
      >
        <ArrowLeft
          size={16}
          aria-hidden="true"
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span>{backLabel}</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        {extraActions}

        <button
          type="button"
          onClick={openCommandPalette}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
          aria-label={isId ? "Cari di portfolio (Ctrl+K)" : "Search portfolio (Ctrl+K)"}
        >
          <Search size={15} aria-hidden="true" />
          <span className="hidden sm:inline">{isId ? "Cari" : "Search"}</span>
        </button>

        <button
          type="button"
          onClick={toggleLanguage}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
          aria-label={language === "en" ? "Switch to Indonesian" : "Ganti ke bahasa Inggris"}
        >
          <Languages size={15} aria-hidden="true" />
          <span>{language.toUpperCase()}</span>
        </button>
      </div>
    </div>
  );
};

export default SubpageTopBar;
