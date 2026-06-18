/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Application } from '../types';
import { 
  X, Check, Download, ExternalLink, Calendar, RefreshCw, 
  Sparkles, ShieldCheck, Database, FileSpreadsheet, Server, Cpu, Smartphone 
} from 'lucide-react';
import { AbsensiSekolahLogo, ZeroEffortLogo, ExambrowserLogo } from './Logos';

interface AppDetailModalProps {
  app: Application;
  onClose: () => void;
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({ app, onClose }) => {
  const [activeTab, setActiveTab] = useState<'fitur' | 'arsitektur' | 'panduan'>('fitur');

  // Helper to render correct logo
  const renderLogo = (size: number) => {
    switch (app.id) {
      case 'absensi-sekolah':
        return <AbsensiSekolahLogo size={size} />;
      case 'zeroeffort':
        return <ZeroEffortLogo size={size} />;
      case 'secure-exambrowser':
        return <ExambrowserLogo size={size} />;
      default:
        return <Smartphone className="w-12 h-12 text-slate-500" />;
    }
  };

  const accentColorStyles = {
    emerald: {
      bg: 'bg-emerald-50/70 dark:bg-emerald-500/5',
      border: 'border-emerald-200 dark:border-emerald-500/20',
      text: 'text-emerald-700 dark:text-emerald-400',
      tagBg: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
      button: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500/20'
    },
    amber: {
      bg: 'bg-amber-50/70 dark:bg-amber-500/5',
      border: 'border-amber-200 dark:border-amber-500/20',
      text: 'text-amber-700 dark:text-amber-400',
      tagBg: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
      button: 'bg-amber-650 hover:bg-amber-700 focus:ring-amber-500/20'
    },
    indigo: {
      bg: 'bg-indigo-50/70 dark:bg-indigo-500/5',
      border: 'border-indigo-200 dark:border-indigo-500/20',
      text: 'text-indigo-700 dark:text-indigo-400',
      tagBg: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-805 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30',
      button: 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500/20'
    }
  }[app.accentColor || 'indigo'];

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-4 bg-zinc-950/75 backdrop-blur-md overflow-y-auto animate-fade-in select-none">
      
      {/* Outer Card container */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-gradient-to-b dark:from-[#0d1025]/95 dark:to-[#070914]/98 dark:backdrop-blur-3xl rounded-3xl border border-slate-200 dark:border-white/[0.08] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header decoration */}
        <div className={`h-2 w-full bg-gradient-to-r ${app.accentColor === 'emerald' ? 'from-emerald-500 to-teal-500' : app.accentColor === 'amber' ? 'from-amber-500 to-amber-600' : 'from-indigo-600 to-violet-600'}`} />

        {/* Modal Header content - Optimized for mobile view */}
        <div className="p-5 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start border-b border-slate-100 dark:border-white/[0.05] bg-slate-50/50 dark:bg-white/[0.01]">
          
          <div className="flex-shrink-0">
            {renderLogo(80)}
          </div>

          <div className="flex-1 text-center sm:text-left self-center">
            <div className="flex flex-wrap gap-2 items-center justify-center sm:justify-start mb-2">
              <span className={`text-[10px] px-2.5 py-0.5 font-extrabold rounded-full uppercase tracking-wider font-mono ${accentColorStyles.tagBg}`}>
                Aplikasi Gawai
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                Rilis: {app.releaseDate}
              </span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center justify-center sm:justify-start gap-1.5">
              {app.name}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-xs mt-1.5 font-semibold leading-relaxed max-w-xl">
              {app.shortDesc}
            </p>
          </div>

          {/* Close trigger absolute on top corner for easy exit */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-slate-500 dark:text-slate-400 rounded-full transition-all hover:rotate-90 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Core Tabs navigation body - Touch Friendly Horizontal Scrollable on Mobile */}
        <div className="flex border-b border-slate-100 dark:border-white/[0.05] overflow-x-auto whitespace-nowrap scrollbar-none bg-white dark:bg-transparent px-4">
          {(['fitur', 'arsitektur', 'panduan'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3.5 px-4 font-extrabold text-[11px] border-b-2 tracking-wide uppercase transition-all inline-block shrink-0 ${
                activeTab === tab
                  ? app.accentColor === 'emerald' ? 'border-emerald-500 text-emerald-650 dark:text-[#34d399] dark:border-[#34d399]' 
                    : app.accentColor === 'amber' ? 'border-amber-500 text-amber-650 dark:text-[#fbbf24] dark:border-[#fbbf24]'
                    : 'border-indigo-500 text-indigo-650 dark:text-[#a5b4fc] dark:border-[#818cf8]'
                  : 'border-transparent text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {tab === 'fitur' ? 'Fitur Unggulan' : tab === 'arsitektur' ? 'Sistem Arsitektur' : 'Panduan Instalasi'}
            </button>
          ))}
        </div>

        {/* Tab Detail Contents */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          
          {/* TAB 1: Fitur Unggulan */}
          {activeTab === 'fitur' && (
            <div className="space-y-4 animate-fade-in text-left">
              <div>
                <h4 className="text-slate-900 dark:text-slate-100 font-black text-sm mb-1.5">Tentang Aplikasi</h4>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-semibold">
                  {app.longDesc}
                </p>
              </div>

              {/* INTEGRATED SYSTEM FUNCTIONALITIES - Front and center for instant visibility */}
              <div>
                <h4 className="text-slate-900 dark:text-slate-100 font-black text-sm mb-2.5">Sistem Terintegrasi</h4>
                <div className="flex flex-wrap gap-2">
                  {app.techStack.map((tech, index) => (
                    <span 
                      key={index} 
                      className={`text-[10px] px-3 py-1.5 border rounded-xl font-mono font-black tracking-wide shadow-xs ${accentColorStyles.tagBg}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-slate-900 dark:text-slate-100 font-black text-sm mb-2.5">Detail Fungsional Kerja</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {app.detailedFeatures.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`p-4 rounded-2xl border ${accentColorStyles.bg} ${accentColorStyles.border}`}
                    >
                      <h5 className={`font-black text-xs flex items-center gap-2 ${accentColorStyles.text}`}>
                      <Check className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-[#00ff88]" />
                        {item.title}
                      </h5>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed mt-1 font-semibold">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Arsitektur */}
          {activeTab === 'arsitektur' && (
            <div className="space-y-5 animate-fade-in text-left pl-1">
              <div>
                <h4 className="text-slate-900 dark:text-slate-100 font-extrabold text-xs mb-2.5">Sistem Fungsional Terintegrasi</h4>
                <div className="flex flex-wrap gap-1.5">
                  {app.techStack.map((tech, index) => (
                    <span 
                      key={index} 
                      className={`text-[10px] px-3 py-1 border rounded-lg font-mono font-extrabold transition-all duration-300 ${accentColorStyles.tagBg}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-100 dark:border-white/[0.05] pt-4">
                <div className="p-3 bg-slate-50/75 dark:bg-white/[0.02] rounded-xl border border-slate-200/50 dark:border-white/[0.03] text-center">
                  <Database className="w-5 h-5 mx-auto text-indigo-500 dark:text-[#00d4ff] mb-1.5" />
                  <h5 className="font-extrabold text-[11px] text-slate-800 dark:text-slate-200">Bentuk Penyimpanan</h5>
                  <p className="text-[9px] text-slate-500 dark:text-slate-300 mt-1 uppercase font-mono font-black">Luring-Utama (Offline)</p>
                </div>
                <div className="p-3 bg-slate-50/75 dark:bg-white/[0.02] rounded-xl border border-slate-200/50 dark:border-white/[0.03] text-center">
                  <Cpu className="w-5 h-5 mx-auto text-emerald-500 dark:text-[#00ff88] mb-1.5" />
                  <h5 className="font-extrabold text-[11px] text-slate-800 dark:text-slate-200">Optimasi Performa</h5>
                  <p className="text-[9px] text-slate-500 dark:text-slate-300 mt-1 uppercase font-mono font-black">Responsivitas Tinggi</p>
                </div>
                <div className="p-3 bg-slate-50/75 dark:bg-white/[0.02] rounded-xl border border-slate-200/50 dark:border-white/[0.03] text-center">
                  <Server className="w-5 h-5 mx-auto text-amber-500 dark:text-purple-300 mb-1.5" />
                  <h5 className="font-extrabold text-[11px] text-slate-800 dark:text-slate-200">Prinsip Kerja</h5>
                  <p className="text-[9px] text-slate-500 dark:text-slate-300 mt-1 uppercase font-mono font-black">Pemisahan Alur Bersih</p>
                </div>
              </div>

              <div className="bg-slate-50/60 dark:bg-white/[0.02] p-4 rounded-2xl border border-slate-200/50 dark:border-white/[0.04]">
                <h5 className="font-extrabold text-xs text-slate-800 dark:text-slate-100 mb-1.5">Catatan Desainer Portofolio</h5>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-semibold">
                  Seluruh aplikasi memanfaatkan implementasi asinkronik modern demi kelancaran visual rendering UI 120Hz pada ponsel flagship Android Anda. Pemrosesan data dioptimalkan secara dinamis dengan kebijakan sinkronisasi terpadu dan penanganan eror yang andal.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: Panduan Instalasi APK */}
          {activeTab === 'panduan' && (
            <div className="space-y-4 animate-fade-in text-left">
              <div className="bg-amber-100/10 dark:bg-amber-500/5 border border-amber-500/20 p-4 rounded-2xl">
                <h5 className="text-amber-800 dark:text-amber-300 font-extrabold text-xs mb-1">Penting: Instalasi Manual APK</h5>
                <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  Berhubung aplikasi ini didistribusikan dalam format biner mandiri, Anda disarankan mengizinkan pemasangan installer dari menu pengaturan keamanan gawai Anda untuk kemudahan pemasangan.
                </p>
              </div>

              <div>
                <h4 className="text-slate-900 dark:text-slate-100 font-black mb-2 text-xs">Tata Cara Mengunduh & Memasang di HP:</h4>
                <ol className="list-decimal list-inside text-slate-600 dark:text-slate-200 text-xs space-y-2 font-semibold">
                  <li>Unduh file apk resmi lewat tombol rujukan yang tersedia.</li>
                  <li>Buka aplikasi pengelola berkas di gawai Anda, kemudian pilih berkas installer yang terunduh.</li>
                  <li>Mulai proses pemasangan dengan mengetuk file APK yang berkorelasi.</li>
                  <li>Jika Android memicu pencegahan keselamatan Play Protect, pilih opsi untuk tetap memasangnya.</li>
                  <li>Selesai! Aplikasi kini siap diakses sebagai pintasan di laci menu gawai Anda.</li>
                </ol>
              </div>
            </div>
          )}

        </div>

        {/* Modal footer with action buttons - Side by side on desk, stacked on mobile */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-white/[0.05] bg-slate-50/50 dark:bg-white/[0.01]/80 flex flex-col sm:flex-row gap-2.5 sm:justify-end">
          
          <button 
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] text-slate-700 dark:text-slate-300 text-xs font-extrabold rounded-xl transition cursor-pointer"
          >
            Tutup Dialog
          </button>

          <a 
            href={app.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 bg-[#2e7d32] hover:bg-[#2e7d32]/95 dark:bg-emerald-600 dark:hover:bg-[#10b981] text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer text-center shadow-md dark:shadow-[0_4px_15px_rgba(16,185,129,0.3)] transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <Download className="w-4 h-4 text-emerald-100" />
            <span>Unduh APK</span>
          </a>
        </div>

      </div>

    </div>
  );
};
