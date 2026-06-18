import React, { useState, useEffect, useRef } from "react";
import { 
  Lock, 
  Unlock, 
  ShieldAlert, 
  ShieldCheck, 
  QrCode, 
  PenTool, 
  HelpCircle, 
  Info, 
  AlertTriangle, 
  VolumeX, 
  Volume2, 
  Instagram, 
  Mail, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Menu, 
  X, 
  Smartphone, 
  AlertOctagon, 
  Sparkles,
  Camera,
  Briefcase,
  Grid,
  Users,
  GraduationCap
} from "lucide-react";

// --- FAQ Data ---
interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Apakah siswa bisa keluar dari aplikasi saat ujian?",
    answer: "Tidak. Aplikasi berjalan dalam kiosk mode penuh yang mendalam. Seluruh tombol pintasan navigasi seperti Home, Recent Apps, dan Back akan dinonaktifkan. Hanya pengawas yang bisa mengeluarkan siswa dari mode ujian menggunakan QR code khusus pengawas atau kode manual pengawas."
  },
  {
    question: "Apa yang terjadi jika siswa mencoba keluar?",
    answer: "Jika siswa mencoba melakukan navigasi keluar atau melakukan tindakan mencurigakan (seperti split-screen, menekan tombol power secara sengaja, atau mengakses panel notifikasi), sistem akan menampilkan peringatan keras dengan countdown 5 detik. Jika tidak dikonfirmasi oleh siswa, alarm keras dengan volume 100% otomatis aktif dan hanya bisa dimatikan pengawas."
  },
  {
    question: "Apa yang terjadi jika siswa keluar paksa (matiin HP, force close)?",
    answer: "Saat HP dinyalakan kembali, sistem FairMark otomatis restart secara autorun langsung kembali mengunci layar. Sesi ujian yang sedang berjalan langsung direset (dianggap gugur sewaktu-waktu) dan siswa wajib melakukan scan QR ujian pengawas dari awal demi transparansi."
  },
  {
    question: "Bagaimana cara guru mengeluarkan siswa setelah ujian selesai?",
    answer: "Guru atau pengawas ujian cukup menampilkan QR pengawas di depan kelas atau memberikan kode manual 6-digit. Siswa menekan ikon gembok kecil di pojok kanan bawah, lalu mengarahkan kamera ke QR pengawas atau mengetikkan kode rahasia tersebut."
  },
  {
    question: "Apakah FairMark butuh koneksi internet?",
    answer: "Tergantung platform ujian (CBT) yang sekolah Anda gunakan. Fitur keamanan utama FairMark seperti kiosk mode, deteksi kecurangan offline, alarm lokal, dan integrasi scan QR pengawas sepenuhnya bisa bekerja tanpa koneksi internet sama sekali."
  },
  {
    question: "Apakah FairMark bisa dipakai di semua HP Android?",
    answer: "Ya, FairMark kompatibel dengan hampir semua HP Android bersistem operasi Android 8.0 (Oreo) ke atas. Sangat disarankan bagi siswa untuk memastikan kondisi baterai berada di atas 20% sebelum menekan tombol mulai ujian."
  },
  {
    question: "Apakah data ujian siswa aman?",
    answer: "FairMark hanya bertugas mengunci sistem operasi HP dan memproteksi layar ujian. Kami tidak menyimpan atau mentransmisikan data privasi siswa atau jawaban ujian. Semua pengisian lembar jawab dikelola langsung oleh website ujian sekolah yang guru Anda siapkan."
  }
];

export default function App() {
  // --- Navigation state ---
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- Mockup 1 State (Layar Awal App in Light Mode) ---
  const [m1Modal, setM1Modal] = useState<"none" | "scan" | "manual">("none");
  const [manualLink, setManualLink] = useState("");
  const [manualLinkError, setManualLinkError] = useState("");
  const [m1ScanSuccess, setM1ScanSuccess] = useState(false);

  // --- Mockup 2 State (Kiosk Mode in Dark Mode) ---
  const [m2SupervisorOpen, setM2SupervisorOpen] = useState(false);
  const [m2SupervisorTab, setM2SupervisorTab] = useState<"qr" | "manual">("qr");
  const [m2ManualCode, setM2ManualCode] = useState("");
  const [m2ManualCodeError, setM2ManualCodeError] = useState("");
  const [m2Unlocked, setM2Unlocked] = useState(false);
  
  // Simulation Warning state
  const [simWarningActive, setSimWarningActive] = useState(false);
  const [simCountdown, setSimCountdown] = useState(5);
  const [alarmActive, setAlarmActive] = useState(false);
  
  // Audio contexts
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const audioIntervalRef = useRef<any>(null);
  const countdownIntervalRef = useRef<any>(null);

  // --- FAQ State ---
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // --- Download Toast State ---
  const [downloadAlertOpen, setDownloadAlertOpen] = useState(false);

  // --- Handle FAQ Toggle ---
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // --- Alarm Sound Systems using Web Audio API ---
  const startSiren = () => {
    if (audioCtxRef.current) return; // already playing
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1.0, ctx.currentTime);
      gain.connect(ctx.destination);
      gainRef.current = gain;

      // Two sawtooth oscillators to generate that ear-piercing, alarming dual tone
      const osc1 = ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      osc1.connect(gain);
      osc1.start();
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = "square";
      osc2.frequency.setValueAtTime(440, ctx.currentTime); // A4 note
      osc2.connect(gain);
      osc2.start();
      osc2Ref.current = osc2;

      let highFreq = false;
      audioIntervalRef.current = setInterval(() => {
        if (osc1Ref.current && osc2Ref.current && audioCtxRef.current) {
          const now = audioCtxRef.current.currentTime;
          if (highFreq) {
            osc1Ref.current.frequency.setValueAtTime(1100, now);
            osc2Ref.current.frequency.setValueAtTime(550, now);
          } else {
            osc1Ref.current.frequency.setValueAtTime(800, now);
            osc2Ref.current.frequency.setValueAtTime(400, now);
          }
          highFreq = !highFreq;
        }
      }, 200);

    } catch (err) {
      console.warn("Web Audio API blocked or not supported on your browser.", err);
    }
  };

  const stopSiren = () => {
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    try {
      if (osc1Ref.current) {
        osc1Ref.current.stop();
        osc1Ref.current.disconnect();
        osc1Ref.current = null;
      }
      if (osc2Ref.current) {
        osc2Ref.current.stop();
        osc2Ref.current.disconnect();
        osc2Ref.current = null;
      }
      if (gainRef.current) {
        gainRef.current.disconnect();
        gainRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    } catch (e) {
      console.error("Error stopping sound synthesizer: ", e);
    }
  };

  // --- Handle simulation launch ---
  const launchCheatSimulation = () => {
    // Reset previous states
    stopSiren();
    setAlarmActive(false);
    setM2Unlocked(false);
    setM2SupervisorOpen(false);
    
    // Activate warning popup
    setSimWarningActive(true);
    setSimCountdown(5);

    // Clear any existing countdown timer
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    countdownIntervalRef.current = setInterval(() => {
      setSimCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current);
          setAlarmActive(true);
          setSimWarningActive(false);
          startSiren();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelCheatSimulation = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
    setSimWarningActive(false);
    setSimCountdown(5);
  };

  const turnOffAlarm = () => {
    stopSiren();
    setAlarmActive(false);
  };

  // Reset simulation when component unmounts
  useEffect(() => {
    return () => {
      stopSiren();
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  // --- Subcomponents & Helper Mockups ---
  return (
    <div className="min-h-screen bg-[#0A0E2A] text-white selection:bg-[#3B4FD8] selection:text-white">
      
      {/* 1. NAVBAR SECTION */}
      <nav id="navbar" className="sticky top-0 z-50 bg-[#0A0E2A]/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#3B4FD8] rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20">
                <Lock className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="font-sans font-extrabold text-xl tracking-tight text-white">
                FairMark
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#hero" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">Home</a>
              <a href="#simulation" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">Interactive Demo</a>
              <a href="#fitur" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">Fitur Utama</a>
              <a href="#cara-pakai" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">Cara Pakai</a>
              <a href="#faq" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">FAQ</a>
              <a href="#download" className="bg-[#3B4FD8] hover:bg-blue-600 px-5 py-2 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-blue-900/20 transition-all duration-300 flex items-center space-x-2">
                <span>Download APK</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E2A8A]/30 focus:outline-none transition-all duration-200"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0E2A]/90 backdrop-blur-md border-b border-white/10 flex flex-col px-4 pt-2 pb-6 space-y-4">
            <a 
              href="#hero" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-[#1E2A8A]/20"
            >
              Home
            </a>
            <a 
              href="#simulation" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-[#1E2A8A]/20"
            >
              Interactive Demo
            </a>
            <a 
              href="#fitur" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-[#1E2A8A]/20"
            >
              Fitur Utama
            </a>
            <a 
              href="#cara-pakai" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-[#1E2A8A]/20"
            >
              Cara Pakai
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-[#1E2A8A]/20"
            >
              FAQ
            </a>
            <a 
              href="#download" 
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-[#3B4FD8] hover:bg-blue-600 py-3 rounded-full font-bold transition-all text-white text-sm"
            >
              Download APK (v1.1.0)
            </a>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative pt-12 pb-24 md:py-32 overflow-hidden">
        {/* Abstract decorative graphic elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#1E2A8A]/20 to-[#3B4FD8]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-10 right-[10%] w-[120px] h-[120px] bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none -z-10" />
        <div className="absolute bottom-10 left-[15%] w-[180px] h-[180px] bg-[#3B4FD8]/10 rounded-full blur-[80px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 text-center">
          {/* Subtle glowing patch behind icon */}
          <div className="inline-flex relative mb-8">
            <div className="absolute inset-0 bg-[#3B4FD8] opacity-30 blur-2xl rounded-full scale-125" />
            <div className="bg-[#1E2A8A] text-[#ffffff] p-6 lg:p-7 rounded-3xl border border-white/10 shadow-2xl relative">
              <Lock className="h-16 w-16 lg:h-20 lg:w-20 stroke-[1.5]" />
            </div>
          </div>

          <h1 className="font-sans font-extrabold text-5xl md:text-7xl tracking-tight mb-6 text-white leading-none">
            Fair<span className="text-[#3B4FD8]">Mark</span>
          </h1>

          <p className="font-sans font-medium text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            &ldquo;Nilai yang didapat dengan cara yang adil dan jujur&rdquo;
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a 
              href="#download" 
              className="w-full sm:w-auto bg-[#3B4FD8] hover:bg-blue-600 px-8 py-4 rounded-full font-bold tracking-wide shadow-lg shadow-blue-900/20 transition-all duration-300 transform active:scale-95 flex items-center justify-center space-x-3 text-lg text-white"
            >
              <span>Download APK (v1.1.0)</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            
            <a 
              href="#simulation" 
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 px-8 py-4 rounded-full font-semibold tracking-wide text-slate-300 hover:text-white transition-all duration-300 border border-white/10 flex items-center justify-center space-x-2 text-lg"
            >
              <span>Coba Demo</span>
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </a>
          </div>

          <div className="mt-6 text-sm text-slate-400 font-mono">
            🛡️ Kompatibel dengan Android 8.0 ke atas
          </div>

          {/* Core App Usage Statistics */}
          <div className="mt-12 max-w-md mx-auto grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden group hover:border-[#3B4FD8]/40 transition-all duration-300 shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/10 rounded-full blur-xl pointer-events-none" />
              <Users className="h-5 w-5 text-[#3B4FD8] mb-1.5" />
              <div className="text-xl font-extrabold text-white tracking-tight">500+</div>
              <div className="text-[11px] text-slate-400 mt-0.5 font-sans font-semibold uppercase tracking-wider">Siswa Aktif</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden group hover:border-[#3B4FD8]/40 transition-all duration-300 shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/10 rounded-full blur-xl pointer-events-none" />
              <GraduationCap className="h-5 w-5 text-[#3B4FD8] mb-1.5" />
              <div className="text-xl font-extrabold text-white tracking-tight">1 Sekolah</div>
              <div className="text-[11px] text-slate-400 mt-0.5 font-sans font-semibold uppercase tracking-wider text-center line-clamp-1">SMK Babunnajah</div>
            </div>
          </div>

          {/* Subtle developer profile quick-links */}
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-500 font-medium font-sans max-w-sm mx-auto">
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#3B4FD8] flex items-center space-x-2 transition-colors duration-200 py-1 px-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/5"
            >
              <Grid className="h-3.5 w-3.5 text-[#3B4FD8]" />
              <span className="text-slate-300">Semua Aplikasi Saya</span>
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-[#3B4FD8] flex items-center space-x-2 transition-colors duration-200 py-1 px-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/5"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#3B4FD8]" />
              <span className="text-slate-300">Lihat Portofolio</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3 & 4. INTERACTIVE SHOWCASE (MOCKUPS) SECTION */}
      <section id="simulation" className="py-24 bg-[#070A20] border-y border-[#1E2A8A]/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
              Simulasi Mockup Interaktif FairMark
            </h2>
            <p className="text-lg text-slate-400 font-sans">
              Interaksi langsung dengan simulasi antarmuka FairMark. Ketuk tombol, uji tab verifikasi pengawas, dan saksikan bagaimana sistem alarm antipencurian kami merespon kecurangan ujian!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
            
            {/* MOCKUP 1: LAYAR AWAL APP (Light Theme) */}
            <div className="flex flex-col items-center">
              <div className="mb-6 text-center px-4">
                <span className="inline-block bg-blue-900/50 text-blue-300 border border-blue-500/30 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider font-mono max-w-full leading-relaxed">
                  MOCKUP 1: TAMPILAN SISWA (LIGHT MODE)
                </span>
                <p className="text-slate-400 text-sm mt-2">Halaman awal aplikasi saat siswa bersiap masuk ke ujian sekolah.</p>
              </div>

              {/* PHONE MOCKUP CONTAINER - LIGHT MODE */}
              <div className="relative w-[340px] sm:w-[360px] h-[720px] bg-slate-950 border-[10px] border-slate-800 rounded-[45px] shadow-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-slate-700">
                {/* Notch / Speaker bar */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-800 rounded-full z-30 flex items-center justify-center">
                  <div className="w-10 h-1 bg-slate-700 rounded-full" />
                </div>

                {/* Status Bar inside screen */}
                <div className="pt-2 px-6 h-10 w-full bg-[#f8fafc] text-slate-700 flex justify-between items-center text-xs font-semibold z-20 select-none">
                  <span>23:09</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-[10px] tracking-tighter mr-0.5">LTE</span>
                    {/* Signal bars */}
                    <svg className="w-4 h-3 text-slate-700 fill-current" viewBox="0 0 24 24">
                      <rect x="2" y="18" width="3" height="4" rx="0.5" />
                      <rect x="7" y="14" width="3" height="8" rx="0.5" />
                      <rect x="12" y="9" width="3" height="13" rx="0.5" />
                      <rect x="17" y="4" width="3" height="18" rx="0.5" />
                    </svg>
                    {/* Wifi Icon */}
                    <svg className="w-4 h-3 text-slate-700 fill-current" viewBox="0 0 24 24">
                      <path d="M12 21c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm-4-4c-.55 0-1-.45-1-1s.45-1 1-1c1.1 0 2 .9 2 2h-2zm8 0h-2c0-1.1.9-2 2-2s1 .45 1 1-.45 1-1 1zm-10-4c-.55 0-1-.45-1-1 0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6H10zm0-2h4c0-1.1-.9-2-2-2s-2 .9-2 2z" />
                    </svg>
                    {/* Battery */}
                    <div className="flex items-center space-x-0.5">
                      <span className="text-[10px]">70%</span>
                      <div className="w-5 h-2.5 border border-slate-700 rounded-sm p-0.5 flex">
                        <div className="bg-slate-700 h-full w-[70%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* APP MAIN CONTENT (SCROLLABLE INSIDE FRAME) */}
                <div className="flex-1 bg-[#ffffff] text-[#0A0E2A] px-4 py-3 select-none overflow-y-auto no-scrollbar relative flex flex-col justify-between">
                  <div>
                    {/* Blue padlock logo block */}
                    <div className="flex flex-col items-center mt-4 mb-4">
                      <div className="bg-[#1E2A8A] text-white p-4 rounded-3xl border border-indigo-400/20 shadow-md">
                        <Lock className="h-10 w-10 text-[#ffffff]" />
                      </div>
                      <h3 className="font-sans font-extrabold text-[#1E2A8A] text-2xl mt-3 tracking-tight">
                        FairMark
                      </h3>
                      <p className="text-center font-sans font-medium text-xs text-slate-500 max-w-[240px] mt-1 leading-normal">
                        Nilai yang didapat dengan cara yang adil dan jujur
                      </p>
                    </div>

                    {/* Scan QR Ujian Button */}
                    <button 
                      onClick={() => {
                        setM1Modal("scan");
                        setM1ScanSuccess(false);
                      }}
                      className="w-full bg-[#1E2A8A] text-white py-3.5 px-4 rounded-2xl flex items-center justify-between shadow-md shadow-[#1E2A8A]/20 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer mb-3.5"
                    >
                      <div className="flex items-center space-x-3">
                        <Lock className="h-5 w-5 text-white" />
                        <span className="font-sans font-bold text-[15px] tracking-wide">Scan QR Ujian</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300" />
                    </button>

                    {/* Manual Link Input Trigger */}
                    <button 
                      onClick={() => {
                        setM1Modal("manual");
                        setManualLink("");
                        setManualLinkError("");
                      }}
                      className="w-full bg-white text-[#1E2A8A] border-2 border-slate-200 hover:border-slate-300 py-3 px-4 rounded-2xl flex items-center justify-center space-x-3 active:scale-[0.98] transition-all cursor-pointer mb-6"
                    >
                      <PenTool className="h-5 w-5 text-[#1E2A8A]" />
                      <span className="font-sans font-bold text-[15px] tracking-wide">Masukan Link Manual</span>
                    </button>

                    {/* INSTRUCTIONS SECION (CARA PENGGUNAAN) */}
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4.5 mb-4">
                      <div className="flex items-center space-x-2 text-[#1E2A8A] mb-3.5 font-bold tracking-wide text-xs">
                        <Info className="h-4.5 w-4.5" />
                        <span className="uppercase">Cara Penggunaan</span>
                      </div>
                      
                      <div className="space-y-3.5">
                        <div className="flex items-start space-x-3 text-slate-600">
                          <span className="bg-[#1E2A8A]/10 text-[#1E2A8A] h-5.5 w-5.5 rounded-full flex items-center justify-center text-xs font-bold leading-none shrink-0 mt-0.5">1</span>
                          <p className="text-[12px] leading-relaxed font-medium">Minta guru untuk menampilkan QR code ujian di depan kelas.</p>
                        </div>
                        <div className="flex items-start space-x-3 text-slate-600">
                          <span className="bg-[#1E2A8A]/10 text-[#1E2A8A] h-5.5 w-5.5 rounded-full flex items-center justify-center text-xs font-bold leading-none shrink-0 mt-0.5">2</span>
                          <p className="text-[12px] leading-relaxed font-medium">Arahkan kamera ke QR code atau ketik link secara manual.</p>
                        </div>
                        <div className="flex items-start space-x-3 text-slate-600">
                          <span className="bg-[#1E2A8A]/10 text-[#1E2A8A] h-5.5 w-5.5 rounded-full flex items-center justify-center text-xs font-bold leading-none shrink-0 mt-0.5">3</span>
                          <p className="text-[12px] leading-relaxed font-medium">Ujian dimulai dalam mode aman. Ikuti instruksi pengawas.</p>
                        </div>
                      </div>
                    </div>

                    {/* SECURITY STATUS (STATUS KEAMANAN) */}
                    <div className="bg-[#1E2A8A]/5 border border-[#1E2A8A]/10 rounded-2xl p-3.5 mb-6">
                      <div className="flex justify-between items-center text-slate-500 text-[10px] font-mono leading-none mb-1.5">
                        <div className="flex items-center space-x-1 font-bold text-[#1E2A8A]">
                          <ShieldAlert className="h-3.5 w-3.5 fill-[#1E2A8A]/10" />
                          <span className="uppercase tracking-wider">Status Keamanan</span>
                        </div>
                        <span className="text-slate-400">v1.1.0</span>
                      </div>
                      <p className="text-[11px] text-slate-600 font-medium">
                        Sistem siap. Pastikan baterai &gt; 20% sebelum memulai.
                      </p>
                    </div>
                  </div>

                  {/* MINI FOOTER */}
                  <div className="pt-2 border-t border-slate-100 text-center">
                    <span className="text-[10px] text-slate-400 font-medium block">
                      &copy; 2026 RestuZawa_Dev. All Rights Reserved.
                    </span>
                    <div className="text-[9px] text-[#1E2A8A] font-semibold mt-1 tracking-wider uppercase">
                      Contact Me
                    </div>
                    <div className="flex items-center justify-center space-x-2 mt-1.5 pb-2">
                      <span className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded text-[10px] flex items-center space-x-1 transition cursor-pointer">
                        <Instagram className="h-3 w-3 text-pink-600" />
                        <span>rex_tuuu</span>
                      </span>
                      <span className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded text-[10px] flex items-center space-x-1 transition cursor-pointer">
                        <Mail className="h-3 w-3 text-[#1E2A8A]" />
                        <span>email</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* --- INNER SIMULATION OVERLAY INTERACTIVE MODALS FOR PHONE 1 --- */}
                {m1Modal === "scan" && (
                  <div className="absolute inset-0 bg-[#0A0E2A]/90 z-40 flex flex-col justify-between p-6">
                    <div />
                    {/* Camera view screen simulation */}
                    <div className="text-center">
                      <div className="relative mx-auto w-44 h-44 bg-slate-900 border-2 border-[#3B4FD8] rounded-3xl overflow-hidden flex items-center justify-center">
                        {/* Green glowing laser line scan animation */}
                        <div className="absolute left-0 right-0 h-0.5 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-bounce" style={{animationDuration: '2.5s'}} />
                        <Camera className="h-10 w-10 text-slate-500" />
                        <span className="absolute bottom-3 text-[10px] tracking-wide text-slate-400 font-mono">ARAHKAN KE QR CODE</span>
                      </div>

                      {m1ScanSuccess ? (
                        <div className="mt-4 bg-green-950/80 border border-green-500/40 text-green-300 p-2.5 rounded-xl text-xs">
                          ✔️ QR Code Terbuka! Simulasi dialihkan ke Kiosk Mode (Mockup 2).
                        </div>
                      ) : (
                        <p className="text-xs text-slate-300 mt-4 font-mono animate-pulse">
                          Mencari Scanner QR Code Ujian Guru...
                        </p>
                      )}
                      
                      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl text-left mt-4">
                        <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                          <strong>Fitur Scan QR:</strong> Fitur ini digunakan untuk scan QR code ujian yang ditampilkan guru di depan kelas. Arahkan kamera ke QR code dan ujian akan otomatis dimulai dalam mode aman.
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setM1ScanSuccess(true);
                          setTimeout(() => {
                            setM1Modal("none");
                            setM1ScanSuccess(false);
                            // Scroll to mockup 2 automatically or activate mockup 2 simulation!
                            const m2El = document.getElementById("mockup-2-heading");
                            if (m2El) m2El.scrollIntoView({ behavior: 'smooth' });
                          }, 1800);
                        }} 
                        className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-xl text-xs font-bold cursor-pointer transition text-white"
                      >
                        Simulasikan Terdeteksi
                      </button>
                      <button 
                        onClick={() => setM1Modal("none")} 
                        className="bg-slate-800 hover:bg-slate-700 font-bold px-4 py-2 rounded-xl text-xs cursor-pointer text-white"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                )}

                {m1Modal === "manual" && (
                  <div className="absolute inset-0 bg-[#0A0E2A]/95 z-40 flex flex-col justify-between p-6">
                    <div />
                    <div>
                      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 text-center">
                        <PenTool className="h-8 w-8 text-[#3B4FD8] mx-auto mb-2" />
                        <h4 className="text-sm font-bold mb-1">Masukan Link Ujian</h4>
                        <p className="text-[11px] text-slate-400 mb-4">Masukkan tautan URL ujian lengkap dari guru pengawas.</p>
                        
                        <input 
                          type="text" 
                          placeholder="https://cbt.sekolah.sch.id/exam-X" 
                          value={manualLink}
                          onChange={(e) => {
                            setManualLink(e.target.value);
                            setManualLinkError("");
                          }}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 outline-none focus:border-[#3B4FD8]"
                        />
                        {manualLinkError && (
                          <div className="text-[10px] text-red-400 text-left mt-1.5 px-1">{manualLinkError}</div>
                        )}

                        <button 
                          onClick={() => {
                            if (!manualLink.trim()) {
                              setManualLinkError("Link ujian tidak boleh kosong!");
                              return;
                            }
                            setM1Modal("none");
                            // Auto scroll to target
                            const m2El = document.getElementById("mockup-2-heading");
                            if (m2El) m2El.scrollIntoView({ behavior: 'smooth' });
                          }} 
                          className="w-full bg-[#3B4FD8] hover:bg-[#3B4FD8]/90 py-2.5 rounded-xl text-xs font-bold mt-4 block text-white"
                        >
                          Mulai Ujian Segera
                        </button>
                      </div>

                      <div className="bg-slate-900/60 border border-slate-800/80 p-3.5 rounded-2xl text-left mt-4 text-[11px] text-slate-400 leading-relaxed">
                        Jika QR code tidak terbaca, kamu bisa memasukkan link ujian secara manual yang diberikan oleh guru.
                      </div>
                    </div>

                    <button 
                      onClick={() => setM1Modal("none")} 
                      className="bg-slate-800 hover:bg-slate-700 py-3 rounded-2xl text-xs font-bold cursor-pointer text-white"
                    >
                      Batal / Kembali
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* MOCKUP 2: KIOSK MODE & VERIFIKASI PENGAWAS (Dark Theme) */}
            <div id="mockup-2" className="flex flex-col items-center">
              <div className="mb-6 text-center px-4">
                <span id="mockup-2-heading" className="inline-block bg-[#3B4FD8]/30 text-indigo-300 border border-[#3B4FD8]/60 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider font-mono max-w-full leading-relaxed">
                  MOCKUP 2: KIOSK MODE JALAN (DARK TEMPLATE)
                </span>
                <p className="text-slate-400 text-sm mt-2">Simulasi layar ujian terkunci. Coba klik simulasi gangguan atau gembok pengawas.</p>
              </div>

              {/* PHONE MOCKUP CONTAINER - DARK MODE */}
              <div className="relative w-[340px] sm:w-[360px] h-[720px] bg-slate-950 border-[10px] border-slate-800 rounded-[45px] shadow-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-slate-700">
                {/* Notch / Speaker bar */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-800 rounded-full z-30 flex items-center justify-center">
                  <div className="w-10 h-1 bg-slate-700 rounded-full" />
                </div>

                {/* Status Bar inside screen (Dark mode colors) */}
                <div className="pt-2 px-6 h-10 w-full bg-slate-950 text-slate-300 flex justify-between items-center text-xs font-semibold z-20 select-none">
                  <span>23:09</span>
                  <div className="flex items-center space-x-1 bg-transparent text-slate-300">
                    <span className="text-[10px] tracking-tighter mr-0.5">LTE</span>
                    {/* Signal icon white */}
                    <svg className="w-4 h-3 fill-current text-slate-300" viewBox="0 0 24 24">
                      <rect x="2" y="18" width="3" height="4" rx="0.5" />
                      <rect x="7" y="14" width="3" height="8" rx="0.5" />
                      <rect x="12" y="9" width="3" height="13" rx="0.5" />
                      <rect x="17" y="4" width="3" height="18" rx="0.5" />
                    </svg>
                    {/* Battery */}
                    <div className="flex items-center space-x-0.5">
                      <span className="text-[10px]">70%</span>
                      <div className="w-5 h-2.5 border border-slate-300 rounded-sm p-0.5 flex">
                        <div className="bg-slate-300 h-full w-[70%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* MAIN EXAM CONTENT / KIOSK SCREEN */}
                <div className="flex-1 bg-slate-950 text-slate-100 flex flex-col justify-between p-4 relative select-none">
                  <div>
                    {/* FairMark mock Header title inside Kiosk Mode */}
                    <div className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 mb-3">
                      <div className="flex items-center space-x-1.5">
                        <Lock className="h-4 w-4 text-[#3B4FD8]" />
                        <span className="text-[11px] font-bold text-slate-300">FairMark Lock</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] text-slate-400 font-mono">KIOSK ACTIVE</span>
                      </div>
                    </div>

                    {/* Simulation trigger info */}
                    <div className="bg-gradient-to-r from-amber-950/60 to-red-950/20 border border-amber-800/40 rounded-xl p-3 mb-4 text-center">
                      <p className="text-[11px] text-amber-200 font-medium">
                        🚨 Latih simulasi kecurangan sekolah dengan menekan tombol uji coba di bawah ini!
                      </p>
                      <button
                        onClick={launchCheatSimulation}
                        className="mt-2 w-full bg-amber-600 hover:bg-amber-500 text-white font-sans font-bold text-[11px] uppercase tracking-wider py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1 shadow-md shadow-amber-600/20 active:scale-95 transition-all text-white"
                      >
                        <ShieldAlert className="h-3.5 w-3.5" />
                        <span>Mulai Simulasi Kecurangan</span>
                      </button>
                    </div>

                    {/* Simulated Exam Sheet Questions */}
                    <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-4 text-left">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] uppercase font-mono text-indigo-400 tracking-wider">Soal Kimia No 14</span>
                        <span className="text-[10px] font-mono text-slate-400">Sisa waktu: 59:20</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 leading-relaxed mb-3.5">
                        Suatu larutan elektrolit biner 0,1 M membeku pada suhu -0,372&deg;C. Jika Kf air = 1,86&deg;C/m, berapakah derajat ionisasi larutan tersebut?
                      </h4>
                      
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2.5 p-2 bg-slate-950/80 border border-slate-800/80 rounded-xl text-[11px] cursor-pointer">
                          <input type="radio" name="options" className="accent-[#3B4FD8]" />
                          <span>A. 0.50</span>
                        </label>
                        <label className="flex items-center space-x-2.5 p-2 bg-slate-950/80 border border-[#3B4FD8]/40 bg-[#3B4FD8]/5 rounded-xl text-[11px] cursor-pointer">
                          <input type="radio" name="options" defaultChecked className="accent-[#3B4FD8]" />
                          <span className="text-white font-medium">B. 1.00 (Benar)</span>
                        </label>
                        <label className="flex items-center space-x-2.5 p-2 bg-slate-950/80 border border-slate-800/80 rounded-xl text-[11px] cursor-pointer">
                          <input type="radio" name="options" className="accent-[#3B4FD8]" />
                          <span>C. 0.25</span>
                        </label>
                        <label className="flex items-center space-x-2.5 p-2 bg-slate-950/80 border border-slate-800/80 rounded-xl text-[11px] cursor-pointer">
                          <input type="radio" name="options" className="accent-[#3B4FD8]" />
                          <span>D. Tidak dapat terionisasi</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Kiosk Mode instruction labels and Floating padlock key icon */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-900 mt-2">
                    <div className="text-[10px] text-slate-400 font-mono">
                      <span>v1.1.0-secure</span>
                    </div>

                    {/* Lock pad icon on bottom-right (supervisor button) */}
                    <button 
                      onClick={() => {
                        setM2SupervisorOpen(true);
                        setM2SupervisorTab("qr");
                        setM2ManualCode("");
                        setM2ManualCodeError("");
                      }}
                      className="bg-[#1E2A8A] border-2 border-indigo-400 hover:bg-indigo-900 p-2.5 rounded-full text-white shadow-xl flex items-center justify-center transition cursor-pointer active:scale-90"
                      title="Supervisor verification button"
                    >
                      <Lock className="h-4.5 w-4.5 text-white" />
                    </button>
                  </div>
                </div>

                {/* --- 4a. DIALOG: VERIFIKASI PENGAWAS --- */}
                {m2SupervisorOpen && (
                  <div className="absolute inset-x-0 bottom-0 top-10 bg-black/75 backdrop-blur-xs z-40 flex items-center justify-center p-4">
                    <div className="w-full max-w-[290px] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between" style={{ minHeight: "360px" }}>
                      
                      {/* Header block with solid blue-navy banner */}
                      <div className="bg-[#1E2A8A] p-4 text-center">
                        <div className="flex items-center justify-center space-x-2 text-white font-bold mb-1">
                          <CheckCircle2 className="h-5.5 w-5.5 text-green-400 shrink-0" />
                          <h4 className="text-sm font-sans tracking-wide">Verifikasi Pengawas</h4>
                        </div>
                        <p className="text-[10px] text-indigo-200 leading-normal">
                          Hanya pengawas/guru yang dapat keluar dari mode ujian
                        </p>
                      </div>

                      {/* TWO TABS NAVIGATION SELECTOR */}
                      <div className="flex border-b border-slate-800 font-sans text-xs">
                        <button 
                          onClick={() => setM2SupervisorTab("qr")}
                          className={`flex-1 text-center py-2.5 font-bold transition-all ${m2SupervisorTab === "qr" ? "text-[#3B4FD8] border-b-2 border-[#3B4FD8]" : "text-slate-400 hover:text-white"}`}
                        >
                          Scan QR
                        </button>
                        <button 
                          onClick={() => setM2SupervisorTab("manual")}
                          className={`flex-1 text-center py-2.5 font-bold transition-all ${m2SupervisorTab === "manual" ? "text-[#3B4FD8] border-b-2 border-[#3B4FD8]" : "text-slate-400 hover:text-white"}`}
                        >
                          Kode Manual
                        </button>
                      </div>

                      {/* TAB CONTENT PANEL */}
                      <div className="p-4 flex-1 flex flex-col justify-center text-center">
                        
                        {m2SupervisorTab === "qr" && (
                          <div className="space-y-4">
                            <p className="text-[11px] text-slate-300 leading-relaxed">
                              Minta guru untuk memperlihatkan Kode QR pengawas.
                            </p>
                            
                            {/* Blue Scan Button */}
                            <button 
                              onClick={() => {
                                setM2Unlocked(true);
                                setTimeout(() => {
                                  setM2SupervisorOpen(false);
                                  setM2Unlocked(false);
                                }, 1500);
                              }}
                              className="w-full bg-[#1E2A8A] hover:bg-indigo-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs active:scale-95 transition flex items-center justify-center space-x-2 shadow-lg cursor-pointer border border-indigo-400 text-white"
                            >
                              <QrCode className="h-4 w-4" />
                              <span>Scan QR Pengawas</span>
                            </button>
                          </div>
                        )}

                        {m2SupervisorTab === "manual" && (
                          <div className="space-y-3">
                            <p className="text-[11px] text-slate-400 leading-tight">
                              Masukkan 4 Digit Kode Pengawas dari Guru Anda:
                            </p>
                            
                            {/* Simple Simulator digit entry keypad/input */}
                            <input 
                              type="password" 
                              maxLength={4}
                              placeholder="••••"
                              value={m2ManualCode}
                              onChange={(e) => {
                                setM2ManualCode(e.target.value.replace(/\D/g, ""));
                                setM2ManualCodeError("");
                              }}
                              className="w-24 bg-slate-950 border border-slate-800 rounded-xl py-1.5 px-3 uppercase tracking-widest text-center text-sm font-extrabold focus:border-[#3B4FD8] outline-none text-white mx-auto block"
                            />
                            {m2ManualCodeError && (
                              <p className="text-[9px] text-red-400 font-medium">{m2ManualCodeError}</p>
                            )}
                            
                            <div className="text-[9px] text-slate-500 font-mono">
                              (Masukkan kode &ldquo;1234&rdquo; untuk simulasikan unlock!)
                            </div>

                            <button 
                              onClick={() => {
                                if (m2ManualCode === "1234") {
                                  setM2Unlocked(true);
                                  setTimeout(() => {
                                    setM2SupervisorOpen(false);
                                    setM2Unlocked(false);
                                  }, 1500);
                                } else {
                                  setM2ManualCodeError("Kode Pengawas Salah!");
                                }
                              }}
                              className="w-full bg-[#3B4FD8] hover:bg-[#3B4FD8]/90 text-white font-bold py-2 rounded-xl text-xs active:scale-95 transition shadow-md cursor-pointer block text-white"
                            >
                              Terapkan Verifikasi
                            </button>
                          </div>
                        )}

                        {m2Unlocked && (
                          <div className="absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center p-4 z-50">
                            <ShieldCheck className="h-10 w-10 text-green-400 animate-bounce" />
                            <h4 className="text-xs font-serif font-bold text-green-400 mt-2 text-center uppercase">BERHASIL DIVERIFIKASI!</h4>
                            <p className="text-[10px] text-slate-300 tracking-wide text-center mt-1">
                              Akses sistem ujian dinitalkan. Siswa dizinkan keluar mode aman.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* White bottom banner for close button */}
                      <div className="bg-white p-3 border-t border-slate-800 text-center">
                        <button 
                          onClick={() => setM2SupervisorOpen(false)}
                          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 rounded-xl text-xs active:scale-95 transition cursor-pointer"
                        >
                          Tutup / Batal
                        </button>
                      </div>

                    </div>
                  </div>
                )}


                {/* --- 4b. DIALOG: PERINGATAN KECURANGAN SINERGI COUNTDOWN --- */}
                {simWarningActive && (
                  <div className="absolute inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
                    <div className="w-full max-w-[290px] bg-[#1E1F29] border border-red-500/30 rounded-[30px] p-5 shadow-2xl flex flex-col items-center text-center">
                      
                      {/* Triangle caution sign */}
                      <div className="relative mb-3 flex items-center justify-center">
                        <div className="absolute w-16 h-16 bg-red-500/20 blur-xl rounded-full scale-125" />
                        {/* Red warning icon */}
                        <AlertOctagon className="h-14 w-14 text-red-500 relative" />
                      </div>

                      <h4 className="text-red-500 font-extrabold text-sm font-sans tracking-wide mb-2 flex items-center space-x-1 uppercase">
                        <span>⚠️ Peringatan Kecurangan</span>
                      </h4>

                      <p className="text-[11px] text-slate-300 leading-normal font-medium mb-4">
                        Terdeteksi aktivitas mencurigakan! Silakan ketuk tombol verifikasi di bawah ini untuk kembali ke ujian sebelum waktu habis.
                      </p>

                      {/* Beautiful Countdown in orange */}
                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2 mb-4 animate-pulse">
                        <span className="text-xs text-amber-400 font-mono font-bold block">
                          Sisa waktu verifikasi: {simCountdown} detik...
                        </span>
                      </div>

                      <div className="w-full space-y-2">
                        <button 
                          onClick={() => {
                            cancelCheatSimulation();
                          }}
                          className="w-full bg-[#10b981] hover:bg-[#059669] text-white py-2.5 px-4 rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 cursor-pointer active:scale-95 transition text-white"
                        >
                          Verifikasi &amp; Kembali ke Ujian
                        </button>
                      </div>

                    </div>
                  </div>
                )}


                {/* --- 4c. DIALOG SCREAMER: ALARM KECURANGAN AKTIF (SOUND ON) --- */}
                {alarmActive && (
                  <div className="absolute inset-0 bg-red-950/95 z-50 flex flex-col justify-between p-6 animate-flash-red">
                    <div />
                    <div className="text-center">
                      {/* Pulsing alarm shield */}
                      <div className="relative max-w-max mx-auto mb-4">
                        <div className="absolute w-16 h-16 bg-red-500/30 blur-2xl rounded-full scale-150 animate-ping" />
                        <ShieldAlert className="h-16 w-16 text-red-500 relative animate-pulse" />
                      </div>

                      <h4 className="text-slate-100 font-extrabold text-lg tracking-wider font-mono mb-2">
                        🚨 ALARM KECURANGAN AKTIF
                      </h4>

                      <div className="bg-black/40 border border-red-500/40 rounded-2xl p-4 mb-4 text-left">
                        <p className="text-[11px] text-red-200 leading-relaxed font-sans text-center">
                          Aplikasi terkunci penuh! Sinyal audio alarm 100% dipicu karena batas verifikasi habis. Laporan log kecurangan telah dikirim ke admin/guru.
                        </p>
                      </div>

                      {/* Display Volume Status */}
                      <div className="flex items-center justify-center space-x-1.5 text-red-400 text-xs font-bold font-mono py-1">
                        <Volume2 className="h-4 w-4 animate-bounce" />
                        <span>SYNTHETIC SIREN VOLUME 100%</span>
                      </div>
                    </div>

                    <button 
                      onClick={turnOffAlarm}
                      className="w-full bg-red-600 hover:bg-red-500 border border-white/20 hover:border-white text-white font-black py-4 rounded-2xl text-xs shadow-2xl transition cursor-pointer active:scale-95 tracking-widest uppercase font-mono shadow-red-500/30 hover:shadow-red-500/60"
                    >
                      Matikan Alarm
                    </button>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. FITUR UTAMA SECTION */}
      <section id="fitur" className="py-24 bg-[#0A0E2A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-indigo-900/60 text-indigo-300 border border-[#1E2A8A] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-mono uppercase">
              Pertahanan Terbaik
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-4 mb-4 text-slate-100">
              Fitur Keamanan Utama FairMark
            </h2>
            <p className="text-slate-400 text-lg">
              Sistem proteksi multi-layer yang dirancang khusus untuk memotong segala bentuk kecurangan digital demi kelancaran ujian objektif.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Kiosk Mode */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B4FD8]/80 rounded-3xl p-8 transition-all duration-300 shadow-xl group">
              <div className="bg-white/5 group-hover:bg-[#3B4FD8] p-4 text-[#ffffff] rounded-2xl max-w-max mb-6 transition-all duration-300 border border-white/5">
                <Lock className="h-7 w-7 text-[#3B4FD8] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100 font-sans tracking-wide">
                🔒 Kiosk Mode
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Siswa tidak bisa keluar, meminimalkan aplikasi, atau berpindah aplikasi selama ujian berlangsung. Sistem operasi perangkat dikunci rapat sepenuhnya tanpa celah bypass.
              </p>
            </div>

            {/* Card 2: Anti-Cheat Warning */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B4FD8]/80 rounded-3xl p-8 transition-all duration-300 shadow-xl group">
              <div className="bg-white/5 group-hover:bg-[#3B4FD8] p-4 text-[#ffffff] rounded-2xl max-w-max mb-6 transition-all duration-300 border border-white/5">
                <ShieldAlert className="h-7 w-7 text-[#3B4FD8] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100 font-sans tracking-wide">
                ⚠️ Anti-Cheat Warning
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Jika sistem mendeteksi aktivitas mencurigakan (seperti split-screen atau manipulasi notifikasi), dialog peringatan otomatis muncul dengan countdown hitung mundur sensitif selama 5 detik.
              </p>
            </div>

            {/* Card 3: Alarm Otomatis */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B4FD8]/80 rounded-3xl p-8 transition-all duration-300 shadow-xl group">
              <div className="bg-white/5 group-hover:bg-[#3B4FD8] p-4 text-[#ffffff] rounded-2xl max-w-max mb-6 transition-all duration-300 border border-white/5">
                <AlertOctagon className="h-7 w-7 text-[#3B4FD8] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100 font-sans tracking-wide">
                🚨 Alarm Otomatis
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Apabila diabaikan atau siswa mematikan paksa HP saat ujian, begitu perangkat dinyalakan kembali aplikasi otomatis merestart ke tampilan terkunci, mereset sesi, dan membunyikan alarm keras.
              </p>
            </div>

            {/* Card 4: Verifikasi Pengawas */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B4FD8]/80 rounded-3xl p-8 transition-all duration-300 shadow-xl group md:col-span-1 lg:col-span-1">
              <div className="bg-white/5 group-hover:bg-[#3B4FD8] p-4 text-[#ffffff] rounded-2xl max-w-max mb-6 transition-all duration-300 border border-white/5">
                <ShieldCheck className="h-7 w-7 text-[#3B4FD8] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100 font-sans tracking-wide">
                📷 Verifikasi Pengawas
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Proses keluar dari lingkungan ujian Kiosk Mode mutlak hanya bisa dilakukan oleh guru/pengawas melalui QR code otentikator khusus maupun input kode manual pengawas yang dinamis.
              </p>
            </div>

            {/* Card 5: Scan QR Ujian */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B4FD8]/80 rounded-3xl p-8 transition-all duration-300 shadow-xl group md:col-span-2 lg:col-span-2">
              <div className="bg-white/5 group-hover:bg-[#3B4FD8] p-4 text-[#ffffff] rounded-2xl max-w-max mb-6 transition-all duration-300 border border-white/5">
                <QrCode className="h-7 w-7 text-[#3B4FD8] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100 font-sans tracking-wide">
                📱 Scan QR Ujian Mudah
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-sans">
                Pengalaman masuk ke lembar ujian yang sangat instan. Siswa hanya tinggal melakukan scanning satu kali pada QR code yang diproyeksikan guru di depan kelas, atau melakukan input URL ujian cadangan secara manual.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 6. CARA PAKAI SECTION */}
      <section id="cara-pakai" className="py-24 bg-[#070A20] border-y border-[#1E2A8A]/30 relative">
        <div className="absolute top-0 left-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-[80px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="bg-indigo-900/50 text-indigo-300 border border-indigo-500/30 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-mono uppercase">
              Panduan Guru &amp; Siswa
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-4 mb-4 text-white">
              Langkah Penggunaan Aplikasi
            </h2>
            <p className="text-slate-400 text-lg">
              Hanya butuh 3 langkah instan untuk memulai standardisasi ujian anti-manipulasi di institusi pengajaran Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 hover:border-[#3B4FD8]/40 transition-all duration-300 rounded-3xl">
              <div className="absolute -top-10 bg-[#0A0E2A] border-2 border-[#3B4FD8] text-[#3B4FD8] h-20 w-20 rounded-full flex items-center justify-center font-sans font-black text-3xl shadow-xl shadow-blue-950/40">
                01
              </div>
              <div className="mt-12 mb-4 bg-white/5 border border-white/5 p-3 rounded-2xl text-[#3B4FD8]">
                <QrCode className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">
                Minta QR ke Guru
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Guru menampilkan QR code tautan ujian atau form CBT di depan papan tulis kelas menggunakan LCD proyektor sekolahan.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-[#3B4FD8]/10 border border-[#3B4FD8]/40 rounded-3xl">
              <div className="absolute -top-10 bg-[#3B4FD8] text-[#ffffff] h-20 w-20 rounded-full flex items-center justify-center font-sans font-black text-3xl shadow-xl shadow-blue-900/40">
                02
              </div>
              <div className="mt-12 mb-4 bg-[#3B4FD8] p-3 rounded-2xl">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">
                Scan QR / Masukan Link
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Siswa membuka FairMark pada HP mading, menekan tombol pindaian, lalu mengarahkan kamera atau mengetikkan URL manual guru.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white/5 border border-white/10 hover:border-[#3B4FD8]/40 transition-all duration-300 rounded-3xl">
              <div className="absolute -top-10 bg-[#0A0E2A] border-2 border-[#3B4FD8] text-[#3B4FD8] h-20 w-20 rounded-full flex items-center justify-center font-sans font-black text-3xl shadow-xl shadow-blue-950/40">
                03
              </div>
              <div className="mt-12 mb-4 bg-white/5 border border-white/5 p-3 rounded-2xl text-[#3B4FD8]">
                <Lock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">
                Mulai Ujian
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Sistem FairMark seketika mengunci layar masuk ke Kiosk Mode. Kerjakan paket lembar lembar ujian dengan tenang dan luhur.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section id="faq" className="py-24 bg-[#0A0E2A]" role="region" aria-label="Pertanyaan yang Sering Diajukan">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="bg-indigo-900/50 text-indigo-300 border border-[#1E2A8A] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-mono uppercase">
              Informasi Tambahan
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-4 mb-4 text-slate-100">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-slate-400 text-lg">
              Temukan jawaban lengkap atas keraguan lazim terkait fungsionalitas dan eksekusi platform proteksi FairMark.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg hover:border-white/25"
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center space-x-3 hover:bg-white/5 transition duration-200"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-slate-100 tracking-wide font-sans">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-[#3B4FD8] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {/* Dynamic smooth collapse/expand drawer */}
                  <div 
                    className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[300px] border-t border-white/10" : "max-h-0"} overflow-hidden`}
                  >
                    <div className="p-6 text-sm text-slate-300 leading-relaxed font-normal font-sans bg-black/20">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. FOOTER & CONTACT SECTION */}
      <section id="download" className="py-20 bg-gradient-to-b from-[#0A0E2A] to-[#050716] text-center relative border-t border-white/10">
        <div className="absolute inset-0 bg-[#3B4FD8]/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 relative">
          <div className="bg-white/5 p-4.5 rounded-3xl text-white inline-flex mb-6 border border-white/10">
            <Lock className="h-8 w-8 text-[#3B4FD8]" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Unduh FairMark Sekarang
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Ciptakan transparansi nilai ujian sekolah anak didik Anda. Lindungi kejujuran akademik sekolah secara instan.
          </p>

          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              setDownloadAlertOpen(true);
              setTimeout(() => {
                setDownloadAlertOpen(false);
              }, 4000);
            }}
            className="inline-flex bg-[#3B4FD8] hover:bg-blue-600 px-8 py-4.5 rounded-full font-black text-lg tracking-wide shadow-2xl shadow-blue-900/20 text-white transition-all transform active:scale-95 space-x-3 mb-16 border border-white/10 cursor-pointer"
          >
            <Smartphone className="h-5.5 w-5.5" />
            <span>DOWNLOAD APK (v1.1.0)</span>
          </a>

          {/* Contact separator line */}
          <div className="relative flex items-center justify-center my-8">
            <div className="absolute inset-x-0 h-[1px] bg-white/10" />
            <span className="bg-[#050716] px-6 text-slate-500 font-mono text-xs uppercase tracking-widest font-bold z-10">
              Contact Me
            </span>
          </div>

          {/* Social media connections */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-6">
            <a 
              href="https://instagram.com/rex_tuuu" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-2.5 text-slate-400 hover:text-pink-400 transition"
            >
              <Instagram className="h-5 w-5 text-pink-500" />
              <span className="font-sans font-bold">rex_tuuu</span>
            </a>
            
            <a 
              href="mailto:restuibrahim008@gmail.com" 
              className="flex items-center space-x-2.5 text-slate-400 hover:text-[#3B4FD8] transition"
            >
              <Mail className="h-5 w-5 text-indigo-400" />
              <span className="font-sans font-bold">restuibrahim008@gmail.com</span>
            </a>
          </div>

          {/* Quick links to developer portfolio & other apps */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center space-x-2 px-5 py-2 bg-white/5 hover:bg-[#3B4FD8]/20 text-slate-300 hover:text-white rounded-full border border-white/10 hover:border-[#3B4FD8]/40 transition-all duration-300 text-xs font-semibold cursor-pointer"
            >
              <Grid className="h-3.5 w-3.5 text-[#3B4FD8]" />
              <span>Lihat Semua Aplikasi Saya</span>
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center space-x-2 px-5 py-2 bg-white/5 hover:bg-[#3B4FD8]/20 text-slate-300 hover:text-white rounded-full border border-white/10 hover:border-[#3B4FD8]/40 transition-all duration-300 text-xs font-semibold cursor-pointer"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#3B4FD8]" />
              <span>Lihat Portofolio</span>
            </a>
          </div>

          <div className="text-slate-500 text-xs font-medium">
            <p>&copy; 2026 RestuZawa_Dev. All Rights Reserved.</p>
            <p className="mt-1 text-[10px] text-slate-600">FairMark didesain untuk pengamanan integrasi CBT ujian sekolah Indonesia.</p>
          </div>
        </div>
      </section>

      {/* Elegant Dark Style Custom Toast Notification */}
      {downloadAlertOpen && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A0E2A]/95 border border-[#3B4FD8] text-slate-100 px-6 py-4.5 rounded-2xl shadow-2xl flex items-center space-x-3 backdrop-blur-md animate-bounce">
          <CheckCircle2 className="h-6 w-6 text-green-400 shrink-0" />
          <div className="text-left">
            <h4 className="text-xs font-bold font-sans text-white">Download Dimulai!</h4>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5">File APK FairMark v1.1.0 sedang diunduh ke perangkat Anda.</p>
          </div>
        </div>
      )}

    </div>
  );
}
