/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Application {
  id: string;
  name: string;
  emoji: string;
  accentColor: 'emerald' | 'amber' | 'indigo';
  shortDesc: string;
  longDesc: string;
  techStack: string[];
  features: string[];
  detailedFeatures: { title: string; description: string }[];
  downloads: number;
  releaseDate: string;
  lastUpdate: string;
  demoUrl: string;
  downloadUrl: string;
  badgeText?: string;
}

export const APPLICATIONS: Application[] = [
  {
    id: "secure-exambrowser",
    name: "FariMark",
    emoji: "🔒",
    accentColor: "indigo",
    shortDesc: "Ubah instan tablet & ponsel siswa menjadi terminal ujian steril anti-curang berbasis Penguncian Layar Utama.",
    longDesc: "Secure Exambrowser Kiosk menjamin integritas ujian digital di sekolah. Dengan mengunci akses tombol kembali, menyembunyikan panel status atas, menonaktifkan tangkapan layar, serta memantau pergeseran fokus aktivitas, siswa tidak memiliki peluang untuk mencari jawaban di luar ujian.",
    techStack: ["Sistem Pengunci Layar Kiosk", "Proteksi Tangkapan Layar", "Detektor Pelanggaran Suara", "Pemindai Kode Respon Cepat", "Sistem Keamanan Akses Pengawas"],
    features: [
      "Fitur pengunci layar penuh menstabilkan ujian di halaman utama gawai",
      "Proteksi tangguh anti-tangkapan layar, perekaman video, & pemisah layar",
      "Sistem alarm otomatis mendeteksi perpindahan fokus layar di gawai",
      "Verifikasi soal praktis menggunakan kamera pemindai kode respon cepat",
      "Sandi bypass khusus bagi guru pengawas kelas bersandi terenkripsi"
    ],
    detailedFeatures: [
      {
        title: "Kunci Layar Kiosk Mode Wajib",
        description: "Fitur penguncian otomatis di mana sistem meniadakan navigasi gawai fisik untuk memastikan siswa tetap berada dalam lembar pengerjaan digital."
      },
      {
        title: "Proteksi Sandi dan Tangkapan Layar",
        description: "Layar dilindungi secara mutlak dari upaya screenshot, perekaman layar, maupun mirroring nirkabel ke monitor eksternal selama sesi evaluasi berlangsung."
      },
      {
        title: "Sistem Alarm Pelanggaran",
        description: "Apabila siswa mencoba mendobrak sistem operasi gawai untuk keluar, alarm keras akan aktif dan guru pengawas kelas langsung mendapat indikator visual pelanggaran."
      },
      {
        title: "Pintu Masuk Piringan Kode QR",
        description: "Siswa dapat masuk ke ujian dengan memindai kode respon cepat dinamis yang terpajang di proyektor kelas untuk mencegah kebocoran tautan pengerjaan."
      },
      {
        title: "Sandi Darurat Admin Sekolah",
        description: "Pengawas dapat dengan mudah meloloskan gawai siswa jika terjadi hal mendesak menggunakan kode autentikasi administratif kelas."
      }
    ],
    downloads: 500,
    releaseDate: "10 Maret 2026",
    lastUpdate: "05 Juni 2026",
    demoUrl: "#",
    downloadUrl: "#"
  },
  {
    id: "zeroeffort",
    name: "ZeroEffort",
    emoji: "💰",
    accentColor: "amber",
    shortDesc: "Asisten pengatur keuangan pribadi pintar yang mencatat pengeluaran Anda dari foto struk belanja dengan pemindai otomatis.",
    longDesc: "ZeroEffort dirancang untuk menghilangkan beban mencatatkan pengeluaran secara manual. Cukup ambil foto struk belanjaan Anda, dan kecerdasan buatan terintegrasi akan mendeteksi daftar belanjaan, harga total, rincian biaya, serta menentukan kategori pengeluaran secara akurat.",
    techStack: ["Sensor Kamera Pintar", "Kecerdasan Buatan Terintegrasi", "Pengatur Anggaran Otomatis", "Manajemen Multi-Dompet", "Keamanan Terenkripsi"],
    features: [
      "Pemindaian struk instan berbasis sistem sensor deteksi visual",
      "Penyusunan kategori belanja otomatis lewat analisis asisten pintar",
      "Pengelolaan akun multi-rekening (Tunai, Bank, Dompet Digital)",
      "Perencanaan anggaran bulanan pintar dilengkapi alarm peringatan batas",
      "Ekspor laporan keuangan berkala dalam berkas dokumen rapi & pencadangan otomatis"
    ],
    detailedFeatures: [
      {
        title: "Pindai Struk dengan Sensor Deteksi Visual",
        description: "Teknologi sensor pintar bawaan yang berjalan cepat di perangkat mengidentifikasi digit angka, harga total, tanggal, dan nama toko secara instan bahkan pada kertas struk yang pudar."
      },
      {
        title: "Kategorisasi Otomatis",
        description: "Setiap rincian dari struk dikelompokkan oleh asisten cerdas ke dalam pos anggaran yang sesuai secara mandiri (seperti pos Bahan Pangan, pos Transportasi, maupun Hiburan)."
      },
      {
        title: "Multi-Dompet & Aliran Kas",
        description: "Kelola berbagai dompet sekaligus, seperti uang tunai fisik, saldo bank utama, hingga dompet digital populer untuk memudahkan transfer serta mutasi dana antar rekening."
      },
      {
        title: "Batas Anggaran & Alarm Cerdas",
        description: "Tetapkan batas maksimal belanja bulanan. Sistem akan mengirim notifikasi interaktif sebelum pembelanjaan Anda melewati batas alokasi anggaran yang aman."
      },
      {
        title: "Laporan visual Profesional",
        description: "Cetak ringkasan neraca kas bulanan lengkap secara visual dalam tata ruang modular yang modern, rapi, dan mudah dipahami dalam sekali lirik."
      }
    ],
    downloads: 856,
    releaseDate: "15 Februari 2026",
    lastUpdate: "20 Juni 2026",
    demoUrl: "#",
    downloadUrl: "#"
  },
  {
    id: "absensi-sekolah",
    name: "Absensi Sekolah",
    emoji: "📚",
    accentColor: "emerald",
    shortDesc: "Aplikasi manajemen kehadiran siswa modern berbasis mobile yang tangguh untuk mempermudah tugas guru di kelas.",
    longDesc: "Absensi Sekolah dirancang khusus untuk memecahkan masalah pencatatan kehadiran tradisional di lingkungan sekolah. Menawarkan kemudahan mencatat absensi harian secara luring (offline-first) dengan kapasitas sinkronisasi otomatis ke lembar kerja berlisensi, aplikasi ini menjamin keandalan pencatatan di daerah minim sinyal sekalipun.",
    techStack: ["Sistem Luring-Utama", "Penyimpanan Lokal Aman", "Sinkronisasi Otomatis", "Desain Antarmuka Modern", "Ekspor Laporan Cepat"],
    features: [
      "Absensi harian instan (Hadir, Sakit, Izin, Alpa) sekali ketuk",
      "Sistem luring-utama menyimpan data lokal aman saat minim sinyal",
      "Sinkronisasi data otomatis secara berkala saat terhubung kembali",
      "Manajemen multi-kelas dan profil siswa tak terbatas",
      "Pengecekan statistik kehadiran siswa harian & bulanan"
    ],
    detailedFeatures: [
      {
        title: "Pencatatan Kehadiran Sekali Ketuk",
        description: "Guru dapat dengan cepat menggulir daftar kelas dan memilih status kehadiran dengan tombol status dinamis yang berubah warna sesuai kondisinya secara adaptif."
      },
      {
        title: "Sistem Luring-Utama (Offline-First)",
        description: "Semua log kehadiran disimpan secara aman di penyimpanan lokal gawai Anda. Aplikasi tetap responsif tanpa memerlukan koneksi jaringan."
      },
      {
        title: "Sinkronisasi Realtime",
        description: "Ketika jaringan internet tersambung kembali, sistem secara terpusat menyinkronkan seluruh catatan lokal menuju lembar kerja digital yang aman dan dapat diakses bersama."
      },
      {
        title: "Statistik Dasbor Visual",
        description: "Menampilkan visualisasi grafik donat persentase kehadiran siswa hari ini serta rekapitulasi data guna mempermudah pemantauan jangka panjang."
      },
      {
        title: "Ekspor Laporan Fleksibel",
        description: "Memproduksi dokumen lembar absensi bulanan rapi berformat cetak langsung dari gawai pintar untuk dibagikan secara instan ke nomor WhatsApp kepala sekolah."
      }
    ],
    downloads: 1234,
    releaseDate: "01 Januari 2026",
    lastUpdate: "15 Juni 2026",
    demoUrl: "#",
    downloadUrl: "#"
  }
];
