/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Send, Check, Sparkles, MessageSquare, ShieldAlert, RefreshCw } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Kustomisasi Aplikasi Seluler',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  // 3D Tilt states
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('sending');
    
    // Simulate real server side delivery
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: 'Kustomisasi Aplikasi Seluler',
        message: '',
      });
      setTimeout(() => setStatus('idle'), 4000);
    }, 2000);
  };

  // 3D Tilt handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range: -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range: -0.5 to 0.5
    setTilt({ x: x * 6, y: -y * 6 }); // Less rotation for larger container
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(1.015) translateY(-5px)`
          : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1) translateY(0px)',
        transition: isHovered ? 'transform 0.15s ease-out, border-color 0.5s ease, box-shadow 0.5s ease' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.5s ease, box-shadow 0.5s ease'
      }}
      className="w-full relative bg-white dark:bg-gradient-to-b dark:from-[#0d1025]/85 dark:to-[#070914]/95 dark:backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-white/[0.08] shadow-sm overflow-hidden p-6 md:p-8 transition-all duration-500 hover:border-slate-300 dark:hover:border-purple-500/25 dark:hover:shadow-[0_0_25px_rgba(124,58,237,0.15)] select-none"
    >
      {/* 1. Shimmer line overlay in Dark Mode */}
      <div className="premium-shimmer-lane dark:block hidden">
        <div className="premium-shimmer-stripe" />
      </div>

      {/* 2. Twinkle Sparkle particles layer inside dark mode contactform */}
      <div className="absolute inset-0 pointer-events-none select-none z-1 overflow-hidden opacity-40 dark:opacity-90 dark:block hidden">
        <div className="card-mini-star" style={{ top: '10%', left: '40%', animationDelay: '0.4s', animationDuration: '3s', width: '2.5px', height: '2.5px' }} />
        <div className="card-mini-star" style={{ top: '80%', left: '85%', animationDelay: '1.2s', animationDuration: '3.6s', width: '2px', height: '2px' }} />
        <div className="card-mini-star" style={{ top: '60%', left: '5%', animationDelay: '1.8s', animationDuration: '2.4s', width: '3px', height: '3px' }} />
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Contact info instructions */}
        <div className="md:col-span-5 space-y-4 text-left">
          <div className="inline-flex p-2.5 bg-slate-100 dark:bg-purple-500/10 border border-slate-200/60 dark:border-purple-500/25 rounded-2xl transition-all duration-500">
            <MessageSquare className="w-5 h-5 text-[#1a237e] dark:text-purple-300" />
          </div>
          
          <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100 transition-colors duration-500">
            Tertarik Bekerja Sama?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold transition-colors duration-500">
            Apakah Anda memiliki proyek aplikasi sekolah, instansi, atau sistem manajemen kustom berkelanjutan yang ingin dikembangkan dengan performa tangguh bagi pengguna? Hubungi saya lewat formulir interaktif di samping atau langsung via surat elektronik resmi.
          </p>

          <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-slate-100 dark:bg-purple-950/40 border dark:border-purple-500/15 rounded-lg text-slate-500 dark:text-purple-400 transition-colors duration-500">
                <Mail className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider transition-colors duration-500">Surel / E-mail Resmi</p>
                <a href="mailto:restuibrahim008@gmail.com" className="text-xs font-black text-[#1a237e] dark:text-teal-300 hover:underline dark:hover:text-[#00ff88] transition-colors duration-300">
                  restuibrahim008@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Messaging form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4 text-left">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black text-slate-400 dark:text-purple-400/80 uppercase tracking-wider block mb-1.5 transition-colors duration-500">Nama Anda</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="cth. Ahmad"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#070914]/85 border border-slate-200 dark:border-white/10 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-[#1a237e] focus:ring-1 focus:ring-[#1a237e] dark:focus:border-purple-500/50 dark:focus:ring-purple-500/30 focus:bg-white dark:focus:bg-[#0d1025] transition-all duration-300"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 dark:text-purple-400/80 uppercase tracking-wider block mb-1.5 transition-colors duration-500">Alamat Email</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="cth. email@anda.com"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#070914]/85 border border-slate-200 dark:border-white/10 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-[#1a237e] focus:ring-1 focus:ring-[#1a237e] dark:focus:border-purple-500/50 dark:focus:ring-purple-500/30 focus:bg-white dark:focus:bg-[#0d1025] transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 dark:text-purple-400/80 uppercase tracking-wider block mb-1.5 transition-colors duration-500">Tujuan Pesan</label>
            <select 
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#070914]/85 border border-slate-200 dark:border-white/10 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#1a237e] dark:focus:border-purple-500/50 focus:bg-white dark:focus:bg-[#0d1025] transition-all duration-300"
            >
              <option value="Kustomisasi Aplikasi Seluler" className="dark:bg-[#0d1025]">Desain Kustom Sistem Gawai</option>
              <option value="Tanya Spec Fitur" className="dark:bg-[#0d1025]">Tanya Detail Kerja / Fitur</option>
              <option value="Kolaborasi Proyek" className="dark:bg-[#0d1025]">Kolaborasi & Kerjasama</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 dark:text-purple-400/80 uppercase tracking-wider block mb-1.5 transition-colors duration-500">Isi Pesan</label>
            <textarea 
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tuliskan ide proyek atau pertanyaan Anda di sini..."
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#070914]/85 border border-slate-200 dark:border-white/10 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-[#1a237e] focus:ring-1 focus:ring-[#1a237e] dark:focus:border-purple-500/50 dark:focus:ring-purple-500/30 focus:bg-white dark:focus:bg-[#0d1025] transition-all duration-300"
            />
          </div>

          {/* Toast / Alert Status displays */}
          {status === 'success' && (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/30 p-2.5 rounded-xl flex items-center gap-2 text-xs text-emerald-800 dark:text-[#00ff88] transition-all duration-500">
              <Check className="w-4 h-4 text-emerald-500 dark:text-[#00ff88] animate-bounce" />
              <span className="font-semibold">Simulasi pengiriman berhasil dikirim ke Restuzawa!</span>
            </div>
          )}

          {status === 'error' && (
            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-500/35 p-2.5 rounded-xl flex items-center gap-2 text-xs text-rose-800 dark:text-rose-400 transition-all duration-500">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <span className="font-semibold">Harap lengkapi semua isian terlebih dahulu!</span>
            </div>
          )}

          <button 
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3 bg-[#1a237e] hover:bg-[#1a237e]/90 dark:bg-gradient-to-r dark:from-[#7c3aed] dark:to-[#4f46e5] dark:hover:from-[#8b5cf6] dark:hover:to-[#6366f1] disabled:bg-slate-400 dark:disabled:bg-slate-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm dark:shadow-[0_4px_15px_rgba(124,58,237,0.25)] transform hover:scale-[1.015] active:scale-[0.99] z-10"
          >
            {status === 'sending' ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Pesan</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
