import React, { useState } from 'react';
import { Sparkles, Calendar, Cpu } from 'lucide-react';

export const SecretProjectCard: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt handlers to match the interactive premium feel of other cards
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 10, y: -y * 10 });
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
      className={`group relative bg-white dark:bg-gradient-to-b dark:from-[#0d1025]/90 dark:to-[#070914]/98 dark:backdrop-blur-2xl rounded-3xl border transition-all duration-500 p-6 flex flex-col justify-between shadow-sm cursor-default overflow-hidden ${
        isHovered 
          ? 'border-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.4)] dark:shadow-[0_0_40px_rgba(139,92,246,0.55)]' 
          : 'border-slate-200 dark:border-white/[0.08] shadow-md dark:shadow-[0_0_20px_rgba(139,92,246,0.15)]'
      }`}
    >
      {/* Mystical Blink particles layers around and insidecard */}
      <div className="absolute inset-0 pointer-events-none select-none z-1 overflow-hidden">
        {/* Blinking stardust particles */}
        <div className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping" style={{ top: '12%', left: '85%', animationDuration: '3s' }} />
        <div className="absolute w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" style={{ top: '80%', left: '10%', animationDuration: '2.5s' }} />
        <div className="absolute w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{ top: '48%', left: '90%', animationDuration: '4s' }} />
        <div className="absolute w-1 h-1 bg-purple-300 rounded-full animate-pulse" style={{ top: '75%', left: '78%', animationDuration: '3.5s' }} />
        <div className="absolute w-1.5 h-1.5 bg-fuchsia-400 opacity-60 rounded-full animate-ping" style={{ top: '22%', left: '15%', animationDuration: '5s' }} />
        
        {/* Ambient neon radial light inside */}
        <div className={`absolute top-0 right-0 w-32 h-32 bg-purple-600/10 dark:bg-[#8b5cf6]/15 rounded-full blur-[40px] transition-all duration-700 ${isHovered ? 'scale-125' : 'scale-100'}`} />
      </div>

      {/* Main content body */}
      <div className="relative z-10 w-full text-left">
        
        {/* Header decoration block */}
        <div className="flex justify-between items-start mb-5">
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-purple-500/10 dark:bg-purple-950/45 border border-purple-500/20 dark:border-purple-500/30 flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 shadow-sm">
            {/* FontAwesome Meteor Icon */}
            <i className="fas fa-meteor text-3xl text-purple-600 dark:text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"></i>
          </div>
          
          <div className="flex flex-col gap-1.5 items-end">
            <span className="text-[9px] font-black font-mono px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200/50 dark:border-purple-500/20 shadow-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping"></span>
              🚧 Dalam Pengembangan
            </span>
            <span className="text-[9px] text-slate-400 dark:text-slate-400 flex items-center gap-1 font-semibold">
              <Calendar className="w-2.5 h-2.5 text-purple-500" />
              Target: Agustus 2026
            </span>
          </div>
        </div>

        {/* Card Title */}
        <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-slate-50">
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent group-hover:brightness-110 transition-all duration-300">
            Project Rahasia
          </span>
        </h3>
        
        {/* Subtitle */}
        <p className="text-[10px] text-slate-400 dark:text-purple-300/80 font-black mt-0.5 tracking-wide uppercase font-mono">
          Sedang dalam pengembangan...
        </p>

        {/* Short description */}
        <p className="text-xs text-slate-600 dark:text-slate-200 mt-2.5 leading-relaxed min-h-[44px]">
          Sebuah mahakarya steril rahasia tingkat tinggi berikutnya yang berfokus pada integrasi fungsional pintar demi kemudahan produktivitas harian Anda.
        </p>

      </div>

      {/* Progress bar bottom region */}
      <div className="mt-6 border-t border-slate-100 dark:border-white/[0.05] pt-5 w-full relative z-10 text-left">
        <div className="flex items-center justify-between text-[11px] font-black text-slate-700 dark:text-purple-300 mb-1.5 font-mono">
          <span className="flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-purple-500 animate-spin-slow" />
            PROGRESS PENGERJAAN
          </span>
          <span className="text-purple-600 dark:text-purple-400">70% Selesai</span>
        </div>
        
        {/* Rounded Progress Tube */}
        <div className="w-full h-2.5 bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden border border-slate-200 dark:border-white/[0.03]">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-600 transition-all duration-1000 shadow-xs"
            style={{ width: '70%', boxShadow: '0 0 10px rgba(168,85,247,0.5)' }}
          />
        </div>
      </div>

    </div>
  );
};
