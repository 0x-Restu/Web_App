/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Application } from '../types';
import { 
  Download, ExternalLink, ArrowRight, ShieldCheck, 
  Sparkles, ShieldAlert, BookOpen, Clock, Tag, ChevronRight 
} from 'lucide-react';
import { AbsensiSekolahLogo, ZeroEffortLogo, ExambrowserLogo } from './Logos';

interface AppCardProps {
  app: Application;
  onDetailClick: () => void;
}

export const AppCard: React.FC<AppCardProps> = ({ app, onDetailClick }) => {
  // 3D tilt state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Translate styles based on color
  const accentColorStyles = {
    emerald: {
      shadowHover: 'hover:shadow-emerald-500/15 dark:hover:shadow-emerald-500/35',
      borderHover: 'hover:border-emerald-300 dark:hover:border-emerald-500/50',
      badgeBg: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/35',
      btnPrimary: 'bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500/20'
    },
    amber: {
      shadowHover: 'hover:shadow-amber-500/15 dark:hover:shadow-amber-500/35',
      borderHover: 'hover:border-amber-300 dark:hover:border-amber-500/50',
      badgeBg: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/35',
      btnPrimary: 'bg-amber-500 hover:bg-amber-600 text-zinc-950 focus:ring-amber-500/20'
    },
    indigo: {
      shadowHover: 'hover:shadow-indigo-500/15 dark:hover:shadow-[#00d4ff]/35',
      borderHover: 'hover:border-indigo-300 dark:hover:border-[#00d4ff]/50',
      badgeBg: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/35',
      btnPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white focus:ring-indigo-500/20'
    }
  }[app.accentColor || 'indigo'];

  // Helper to render correct logo
  const renderLogo = () => {
    switch (app.id) {
      case 'absensi-sekolah':
        return <AbsensiSekolahLogo size={80} />;
      case 'zeroeffort':
        return <ZeroEffortLogo size={80} />;
      case 'secure-exambrowser':
        return <ExambrowserLogo size={80} />;
      default:
        return (
          <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl flex items-center justify-center text-4xl">
            {app.emoji}
          </div>
        );
    }
  };

  const premiumGlowClass = {
    'absensi-sekolah': 'dark:dark-glow-absensi',
    'zeroeffort': 'dark:dark-glow-zeroeffort',
    'secure-exambrowser': 'dark:dark-glow-exambrowser',
  }[app.id] || 'dark:shadow-indigo-500/10';

  // 3D Tilt handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range: -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range: -0.5 to 0.5
    
    // Tilt intensity: max 12 degrees
    setTilt({ x: x * 12, y: -y * 12 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(1.08) translateY(-14px)`
          : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1) translateY(0px)',
        transition: isHovered ? 'transform 0.15s ease-out, border-color 0.5s ease, box-shadow 0.5s ease' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.5s ease, box-shadow 0.5s ease'
      }}
      className={`group relative bg-white dark:bg-gradient-to-b dark:from-[#0d1025]/85 dark:to-[#070914]/95 dark:backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-white/[0.08] p-6 flex flex-col justify-between shadow-sm hover:shadow-2xl premium-card-float cursor-default overflow-hidden ${premiumGlowClass} ${accentColorStyles.borderHover}`}
    >
      {/* 1. Shimmer sweep line in Dark Mode */}
      <div className="premium-shimmer-lane dark:block hidden">
        <div className="premium-shimmer-stripe" />
      </div>

      {/* 2. Twinkle Sparkle particles layer inside dark mode card */}
      <div className="absolute inset-0 pointer-events-none select-none z-1 overflow-hidden opacity-50 dark:opacity-100 dark:block hidden">
        <div className="card-mini-star" style={{ top: '15%', left: '80%', animationDelay: '0.2s', animationDuration: '2.5s', width: '3px', height: '3px' }} />
        <div className="card-mini-star" style={{ top: '75%', left: '15%', animationDelay: '0.8s', animationDuration: '3.5s', width: '2px', height: '2px' }} />
        <div className="card-mini-star" style={{ top: '45%', left: '88%', animationDelay: '1.4s', animationDuration: '2.8s', width: '2.5px', height: '2.5px' }} />
        <div className="card-mini-star" style={{ top: '85%', left: '72%', animationDelay: '2.1s', animationDuration: '4s', width: '2px', height: '2px' }} />
      </div>

      {/* Main card content box */}
      <div className="relative z-10">
        
        {/* Card Header (Logo and indicators) */}
        <div className="flex justify-between items-start mb-5">
          <div className="relative flex-shrink-0 transition-all duration-500 group-hover:scale-105 group-hover:rotate-1">
            {renderLogo()}
            {app.badgeText && (
              <span className={`absolute -top-2 -left-2 text-[9px] font-black tracking-wider uppercase font-mono px-2 py-0.5 rounded-md shadow-md border animate-pulse ${
                app.badgeText === 'Beta' 
                  ? 'bg-emerald-650 dark:bg-emerald-600 text-white border-emerald-400' 
                  : app.badgeText === 'Baru Rilis' 
                    ? 'bg-amber-500 text-slate-900 border-amber-400 font-extrabold' 
                    : 'bg-indigo-650 text-white border-indigo-400'
              }`}>
                {app.badgeText}
              </span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5 items-end">
            <span className="text-[10px] font-black font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-[#a5b4fc] border border-slate-200/60 dark:border-white/[0.03] shadow-xs flex items-center gap-1.5 transition-colors duration-500">
              <Download className="w-3 h-3 text-indigo-600 dark:text-[#00d4ff]" /> 
              {app.id === 'zeroeffort' || app.id === 'absensi-sekolah' ? (
                <span className={`font-extrabold uppercase text-[9px] tracking-wider animate-pulse ${
                  app.id === 'zeroeffort' ? 'text-[#ffaa00] dark:text-[#ffaa00]' : 'text-emerald-600 dark:text-emerald-450'
                }`}>
                  {app.id === 'zeroeffort' ? 'Baru Rilis' : 'Beta'}
                </span>
              ) : (
                <span className="text-[#1a237e] dark:text-[#00ff88] font-black">
                  {app.downloads === 500 ? "500+" : app.downloads.toLocaleString('id-ID')}
                </span>
              )}
              {app.id === 'zeroeffort' || app.id === 'absensi-sekolah' ? null : " down."}
            </span>
            <span className="text-[9px] text-slate-400 dark:text-slate-400 flex items-center gap-1 font-semibold transition-colors duration-500">
              <Clock className="w-2.5 h-2.5 text-[#1a237e] dark:text-purple-400" />
              Up: {app.lastUpdate}
            </span>
          </div>
        </div>

        {/* Card Title - Removed Emoji according to instructions */}
        <h3 className="text-lg font-black text-slate-900 dark:text-slate-50 tracking-tight flex items-center gap-1.5 transition-colors duration-500 text-left">
          <span className="group-hover:text-[#1a237e] dark:group-hover:text-purple-300 transition-colors duration-300">{app.name}</span>
        </h3>

        {/* Short description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed min-h-[44px] text-left transition-colors duration-500">
          {app.shortDesc}
        </p>

        {/* Tech Stack Chips list with cards matching tech colors */}
        <div className="flex flex-wrap gap-1.5 mt-4 min-h-[44px] items-center">
          {app.techStack.map((tech, index) => (
            <span 
              key={index} 
              className={`text-[9px] font-extrabold font-mono px-2.5 py-0.5 border rounded-lg transition-all duration-500 ${accentColorStyles.badgeBg}`}
            >
              {tech}
            </span>
          ))}
        </div>

      </div>

      {/* Card Action Buttons bottom row */}
      <div className="mt-6 border-t border-slate-100 dark:border-white/[0.05] pt-5 space-y-3 relative z-10">
        
        {/* Large Unduh APK Button */}
        <a 
          href={app.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-[#2e7d32] hover:bg-[#2e7d32]/95 dark:bg-gradient-to-r dark:from-emerald-500 dark:to-teal-500 dark:hover:from-[#00ff88] dark:hover:to-[#00cc70] text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md dark:shadow-[0_4px_15px_rgba(0,255,136,0.3)] text-center transform hover:scale-[1.01] active:scale-[0.99]"
          title="Download APK Resmi"
        >
          <Download className="w-4 h-4 text-emerald-100" />
          <span>UNDUH FILE APK</span>
        </a>

        {/* Demo & Detail Buttons side by side with responsive gradient glows */}
        <div className="grid grid-cols-2 gap-2.5">
          <a 
            href={app.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 bg-[#1a237e] hover:bg-[#1a237e]/90 dark:bg-gradient-to-r dark:from-[#7c3aed] dark:to-[#4f46e5] dark:hover:from-[#8b5cf6] dark:hover:to-[#6366f1] text-white text-[11px] font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm dark:shadow-[0_4px_15px_rgba(124,58,237,0.32)] text-center transform hover:scale-[1.01] active:scale-[0.99]"
            title="Kunjungi Demo Seluler"
          >
            <ExternalLink className="w-3.5 h-3.5" /> <span>Demo</span>
          </a>

          <button 
            onClick={onDetailClick}
            className="py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-[11px] font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 border-blue-500 dark:border-blue-400 shadow-md dark:shadow-[0_4px_15px_rgba(37,99,235,0.45)] transform hover:scale-[1.01] active:scale-[0.99]"
            title="Buku Panduan & Fitur Detail"
          >
            <BookOpen className="w-3.5 h-3.5" /> <span>Detail Fitur</span>
          </button>
        </div>
        
      </div>

    </div>
  );
};
