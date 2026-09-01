import React from 'react';
import { Menu, ShieldAlert, Radio } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface HeaderProps {
  onMobileMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuClick, title, subtitle }) => {
  return (
    <header className="sticky top-0 z-20 h-16 bg-[#0B0F17]/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile menu trigger */}
        <button
          onClick={onMobileMenuClick}
          className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col min-w-0">
          <h1 className="text-sm sm:text-base font-semibold text-slate-100 tracking-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-2xs text-slate-400 hidden sm:block truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-2xs font-mono text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
          <span>SOC TELEMETRY STREAM</span>
        </div>

        <NavLink
          to="/analyze-email"
          className="cyber-button-primary text-xs px-3 py-1.5 hidden sm:inline-flex"
        >
          <ShieldAlert className="w-3.5 h-3.5" /> Analyze Submission
        </NavLink>
      </div>
    </header>
  );
};
