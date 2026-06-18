/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Application, APPLICATIONS } from './types';
import { AppCard } from './components/AppCard';
import { AppDetailModal } from './components/AppDetailModal';
import { ContactForm } from './components/ContactForm';
import { SecretProjectCard } from './components/SecretProjectCard';
import { 
  Instagram, Youtube, Github, 
  MessageCircle, Send, Globe, Sparkles, ShieldCheck,
  Layers, Sun, Moon, Smartphone, Cpu, Mail
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // Generate star particles for premium feeling in dark mode
  const [stars, setStars] = useState<{ id: number; top: string; left: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${3 + Math.random() * 5}s`
    }));
    setStars(generatedStars);
  }, []);

  // Sync dark mode style directly with the root HTML elements
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Compute total downloads sum
  const totalDownloads = APPLICATIONS.reduce((total, app) => total + app.downloads, 0);

  return (
    <div className={`smooth-theme-transition min-h-screen font-sans antialiased text-center flex flex-col relative overflow-hidden ${darkMode ? 'premium-bg-dark text-slate-100' : 'bg-[#f8fafc] text-slate-800'}`}>
      
      {/* Subtle background radial glows in light mode */}
      {!darkMode && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#1a237e]/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-[30%] right-[-10%] w-[60%] h-[60%] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
        </>
      )}

      {/* Subtle Star Particles for Dark Mode */}
      {darkMode && (
        <div className="star-particles-container">
          {stars.map((star) => (
            <div 
              key={star.id} 
              className="star-particle" 
              style={{
                top: star.top,
                left: star.left,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </div>
      )}

      {/* NAV BAR */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-500 h-16 flex items-center ${darkMode ? 'bg-[#050711]/70 border-white/10' : 'bg-white/80 border-slate-200/60'}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 w-full flex items-center justify-between">
          
          {/* Left side brand logo */}
          <div className="flex items-center gap-3 group">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-md transition-all group-hover:scale-105 active:scale-95 duration-500 ${darkMode ? 'bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white shadow-purple-500/10' : 'bg-gradient-to-br from-[#1a237e] to-[#283593] text-white'}`}>
              <Layers className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div className="text-left">
              <h1 className={`font-black text-sm tracking-tight transition-colors duration-500 flex items-center gap-1.5 ${darkMode ? 'text-purple-400' : 'text-[#1a237e]'}`}>
                Restuzawa Studio
                <span className={`w-1.5 h-1.5 rounded-full animate-ping ${darkMode ? 'bg-purple-400' : 'bg-emerald-500'}`} />
              </h1>
              <span className={`text-[9px] font-black tracking-widest uppercase font-mono transition-colors duration-500 ${darkMode ? 'text-teal-400' : 'text-[#00796b]'}`}>Portofolio Karya Restu</span>
            </div>
          </div>

          {/* Right side navigation & light/dark mode switch */}
          <div className="flex items-center gap-4">
            <span className={`hidden md:inline-flex items-center gap-1 text-[10px] font-black tracking-wider font-mono border px-2.5 py-1 rounded-lg transition-all duration-500 ${darkMode ? 'text-teal-400 border-teal-500/20 bg-teal-950/20' : 'text-[#00796b] border-teal-500/20 bg-teal-50/50'}`}>
              <ShieldCheck className="w-3.5 h-3.5" /> ECOSYSTEM ACTIVE
            </span>
            
            {/* Custom Interactive Dark Mode Switcher (Sun to Moon Lucide icons with rotative glow) */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-md hover:shadow-lg border cursor-pointer overflow-hidden group/btn ${darkMode ? 'bg-purple-950/45 text-white border-[#7c3aed]/30 hover:border-[#7c3aed]/60 hover:shadow-purple-500/25' : 'bg-white hover:bg-slate-100 text-[#1a237e] border-slate-200/80'}`}
              title={darkMode ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
              aria-label="Tonton Mode"
            >
              <div className="transition-transform duration-500 ease-in-out transform group-hover/btn:rotate-[360deg] select-none">
                {darkMode ? (
                  <Sun className="w-5 h-5 text-amber-400" />
                ) : (
                  <Moon className="w-5 h-5 text-indigo-900" />
                )}
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-14 md:py-20 px-4 flex-shrink-0 z-10">
        <div className="max-w-4xl mx-auto space-y-5">
          {/* Android badge indicator with glowing border */}
          <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-[10px] font-extrabold tracking-wider uppercase font-mono shadow-xs transition-all duration-500 ${darkMode ? 'bg-slate-900/60 border-purple-500/30 text-purple-400 shadow-purple-500/5' : 'bg-slate-200/50 border-[#1a237e]/10 text-[#1a237e]'}`}>
            <Smartphone className={`w-3.5 h-3.5 ${darkMode ? 'text-purple-400' : 'text-[#1a237e]'}`} />
            <span>Portal Resmi Aplikasi Android Restuzawa</span>
          </div>

          {/* Main title Display with optional Neon Light text shadow on dark mode */}
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-3xl mx-auto drop-shadow-xs transition-all duration-500 ${darkMode ? 'text-white neon-text-dark' : 'text-[#1a237e]'}`}>
            Studio Pengembangan <span className={`bg-gradient-to-r bg-clip-text text-transparent transition-all duration-500 ${darkMode ? 'from-purple-400 via-indigo-400 to-teal-400' : 'from-[#1a237e] via-indigo-700 to-indigo-600'}`}>Restuzawa</span>
          </h1>

          {/* Subtitle */}
          <p className={`text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-semibold transition-colors duration-500 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Koleksi rilisan aplikasi berkinerja tinggi yang dirancang oleh <strong>Restu</strong> untuk kebutuhan pendidikan, organisasi keuangan cerdas, dan keamanan steril gawai Anda.
          </p>

          {/* Statistics Row badge grids using precise mode accents */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-8 max-w-md mx-auto">
            <div className={`flex-1 min-w-[140px] px-5 py-3 border rounded-2xl shadow-sm text-left transition-all duration-500 group ${darkMode ? 'bg-[#0b0e1d]/45 border-white/15 hover:border-purple-500/30 shadow-purple-500/[0.01]' : 'bg-white border-slate-200/80 hover:border-[#1a237e]/30'}`}>
              <span className={`text-[9px] block font-bold uppercase tracking-wider font-mono transition-colors duration-500 ${darkMode ? 'text-slate-500' : 'text-[#64748b]'}`}>Total Download</span>
              <span className={`text-xl font-black font-mono tracking-tight group-hover:scale-105 transition-transform inline-block duration-500 ${darkMode ? 'text-purple-400' : 'text-[#1a237e]'}`}>
                {totalDownloads.toLocaleString('id-ID')}+
              </span>
            </div>
            <div className={`flex-1 min-w-[140px] px-5 py-3 border rounded-2xl shadow-sm text-left transition-all duration-500 ${darkMode ? 'bg-[#0b0e1d]/45 border-white/15 hover:border-purple-500/30' : 'bg-white border-slate-200/80 hover:border-[#1a237e]/30'}`}>
              <span className={`text-[9px] block font-bold uppercase tracking-wider font-mono transition-colors duration-500 ${darkMode ? 'text-slate-500' : 'text-[#64748b]'}`}>Target Platform</span>
              <span className={`text-xl font-black font-mono tracking-tight transition-colors duration-500 ${darkMode ? 'text-teal-400' : 'text-orange-655 text-[#7c4dff]'}`}>
                Android 8.0 - 15
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE GRID & SEARCH CONTROLS */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 pb-20 space-y-12 flex-1 z-10 w-full">
        
        {/* Applications list section */}
        <section className="space-y-6">
          <div className={`border-b pb-5 transition-colors duration-550 ${darkMode ? 'border-white/10' : 'border-slate-200/80'}`}>
            <div className="text-left">
              <h2 className={`text-xl font-black tracking-tight flex items-center gap-2 transition-colors duration-500 ${darkMode ? 'text-white' : 'text-[#1a237e]'}`}>
                <Sparkles className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-indigo-500'}`} /> Katalog Proyek Aktif
              </h2>
              <p className={`text-xs mt-0.5 font-bold transition-colors duration-500 ${darkMode ? 'text-slate-400' : 'text-[#64748b]'}`}>Pilih berkas instalasi resmi dari daftar aplikasi berkualitas tinggi di bawah ini.</p>
            </div>
          </div>

          {/* Primary Bento Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPLICATIONS.map((app) => (
              <AppCard 
                key={app.id}
                app={app} 
                onDetailClick={() => setSelectedApp(app)}
              />
            ))}
            <SecretProjectCard />
          </div>
        </section>

        {/* WORK TOGETHER FORM */}
        <section className={`pt-6 border-t transition-colors duration-500 ${darkMode ? 'border-white/10' : 'border-slate-200/80'}`}>
          <ContactForm />
        </section>

      </main>

      <footer className={`border-t bg-transparent py-10 text-center text-xs transition-all duration-500 flex-shrink-0 z-10 ${darkMode ? 'border-white/5 bg-[#050711]/85' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-8">
          
          {/* CONNECT CHANNELS - Elegantly placed in the footer according to instructions */}
          <div className={`flex flex-col items-center justify-center space-y-3.5 p-6 rounded-2xl max-w-2xl mx-auto border border-dashed shadow-xs transition-all duration-500 ${darkMode ? 'bg-[#070913]/90 border-purple-500/20 shadow-purple-500/5' : 'bg-slate-50 border-slate-200'}`}>
            <span className={`text-[11px] font-extrabold uppercase font-mono tracking-widest flex items-center gap-1.5 justify-center transition-colors duration-500 ${darkMode ? 'text-purple-300' : 'text-slate-600'}`}>
              <Globe className={`w-4 h-4 animate-spin-slow ${darkMode ? 'text-purple-400' : 'text-indigo-500'}`} /> Hubungi Restu:
            </span>
            
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a 
                href="https://www.instagram.com/rex_tuuu?igsh=MTVtZ2FyNjZ0bG12cw==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xs ${darkMode ? 'bg-pink-500/10 text-pink-400 hover:bg-pink-500 hover:text-white border border-pink-500/20' : 'bg-pink-500/10 text-pink-600 hover:bg-pink-500 hover:text-white border border-pink-500/10'}`} 
                title="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://www.tiktok.com/@ress_g?_r=1&_t=ZS-97JCqk994xp" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xs ${darkMode ? 'bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white border border-cyan-500/20' : 'bg-cyan-500/10 text-cyan-600 hover:bg-cyan-500 hover:text-white border border-cyan-500/10'}`} 
                title="TikTok"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.21-.42-.45-.61-.7v5.13c.05 3.12-1.72 6.16-4.73 7.18-3.05 1.05-6.64-.17-8.31-2.91-1.7-2.77-1.1-6.63 1.34-8.73 2.15-1.87 5.4-1.99 7.7-.3v4.17c-1.45-1.07-3.56-.95-4.88.27-1.35 1.22-1.54 3.48-.42 4.9 1.11 1.44 3.32 1.84 4.88.94 1.48-.83 2.18-2.61 2.08-4.29V0z"/>
                </svg>
              </a>
              <a 
                href="https://www.threads.com/@rex_tuuu" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xs ${darkMode ? 'bg-indigo-500/10 text-indigo-450 hover:bg-indigo-500 hover:text-white border border-indigo-500/20' : 'bg-indigo-500/10 text-indigo-650 hover:bg-indigo-500 hover:text-white border border-indigo-500/10'}`} 
                title="Threads"
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                  <path d="M12 8a4 4 0 1 0 4 4" />
                  <path d="M12 16c-1.5 0-3-.5-3-2V10a3 3 0 0 1 1.5-2.6M15 15v.5C15 16.5 13.5 18 12 18" />
                </svg>
              </a>
              <a 
                href="https://x.com/Restuzawa" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xs ${darkMode ? 'bg-slate-850/40 text-slate-300 hover:bg-slate-700 hover:text-white border border-white/10' : 'bg-slate-105 text-slate-705 hover:bg-slate-800 hover:text-white border border-slate-200'}`} 
                title="X (Twitter)"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="mailto:restuibrahim008@gmail.com" 
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xs ${darkMode ? 'bg-purple-500/10 text-purple-400 hover:bg-purple-600 hover:text-white border border-purple-500/20' : 'bg-purple-500/10 text-purple-650 hover:bg-purple-600 hover:text-white border border-purple-500/10'}`} 
                title="Email"
              >
                <Mail className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Copyright Info & Designer signature credit */}
          <div className={`flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-6 transition-all duration-500 ${darkMode ? 'border-white/5 text-slate-500' : 'border-slate-100 text-slate-500'}`}>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 border transition-colors duration-500 ${darkMode ? 'bg-purple-500 border-slate-900' : 'bg-emerald-500 border-white'}`}></span>
              </span>
              <span className={`font-extrabold font-sans transition-colors duration-500 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Restuzawa Studio &middot; Dikembangkan oleh Restu
              </span>
            </div>
            
            <div className="font-mono font-bold flex items-center justify-center gap-1 text-slate-700 dark:text-slate-300">
              <Mail className="w-3.5 h-3.5 text-purple-500 dark:text-purple-450" />
              <a href="mailto:restuibrahim008@gmail.com" className="hover:underline hover:text-purple-400 transition-colors">restuibrahim008@gmail.com</a>
              <span className="mx-1">|</span>
              <span>© 2026 Restuzawa</span>
            </div>
          </div>

        </div>
      </footer>

      {/* DETAILED DIALOG MODAL */}
      {selectedApp && (
        <AppDetailModal 
          app={selectedApp} 
          onClose={() => setSelectedApp(null)}
        />
      )}

    </div>
  );
}
