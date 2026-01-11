import React, { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import {
  Heart,
  Users,
  BarChart3,
  User2,
  UserRound,
  Activity,
  UserCog,
  MapPin,
  Clock,
  TrendingUp,
  BookOpen,
  Building2,
  FileText,
  LogOut,
  User,
} from "lucide-react";

interface DashboardProps {
  balitas?: Array<{ jenis_kelamin: string }>;
  keluargas?: Array<any>;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

export default function DashboardIndex({
  balitas = [],
  keluargas = []
}: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif] = useState("dashboard");
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  // Load current user dari localStorage
  useEffect(() => {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        setCurrentUser(JSON.parse(userStr));
      } catch (e) {
        console.error('Error loading current user:', e);
      }
    }
  }, []);

  // Hitung data secara otomatis
  const [stats, setStats] = useState({
    totalAnak: 0,
    lakiLaki: 0,
    perempuan: 0,
    totalKeluarga: 0
  });

  useEffect(() => {
    // Hitung total anak
    const totalAnak = balitas.length;

    // Hitung jumlah laki-laki dan perempuan
    const lakiLaki = balitas.filter(
      balita => balita.jenis_kelamin?.toLowerCase() === 'laki-laki' ||
                balita.jenis_kelamin?.toLowerCase() === 'l'
    ).length;

    const perempuan = balitas.filter(
      balita => balita.jenis_kelamin?.toLowerCase() === 'perempuan' ||
                balita.jenis_kelamin?.toLowerCase() === 'p'
    ).length;

    // Hitung total keluarga
    const totalKeluarga = keluargas.length;

    setStats({
      totalAnak,
      lakiLaki,
      perempuan,
      totalKeluarga
    });
  }, [balitas, keluargas]);

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3, color: "from-cyan-500 to-blue-500", route: "/dashboard" },
    { key: "balita", label: "Data Anak", icon: Heart, color: "from-pink-500 to-rose-500", route: "/balitas" },
    { key: "ibu", label: "Data Ibu", icon: User2, color: "from-purple-500 to-pink-500", route: "/ibus" },
    { key: "ayah", label: "Data Ayah", icon: UserRound, color: "from-blue-500 to-cyan-500", route: "/ayahs" },
    { key: "keluarga", label: "Data Keluarga", icon: Users, color: "from-green-500 to-emerald-500", route: "/keluargas" },
    { key: "pengukuran", label: "Pengukuran", icon: Activity, color: "from-orange-500 to-yellow-500", route: "/pengukurans" },
    { key: "petugas", label: "Petugas", icon: UserCog, color: "from-indigo-500 to-purple-500", route: "/petugaskesehatans" },
    { key: "desa", label: "Desa", icon: MapPin, color: "from-teal-500 to-green-500", route: "/desas" },
    { key: "rekap", label: "Rekap Data", icon: FileText, color: "from-violet-500 to-purple-500", route: "/rekaps" },
    { key: "riwayat", label: "Riwayat", icon: Clock, color: "from-amber-500 to-orange-500", route: "/riwayat_kesehatans" },
    { key: "gizi", label: "Status Gizi", icon: TrendingUp, color: "from-emerald-500 to-teal-500", route: "/status_gizis" },
    { key: "stunting", label: "Pendataan Stunting", icon: BookOpen, color: "from-red-500 to-pink-500", route: "/pendataan_stuntings" },
    { key: "posyandu", label: "Posyandu", icon: Building2, color: "from-emerald-500 to-cyan-500", route: "/posyandus" },
  ];

  const handleMenuClick = (route: string) => {
    router.visit(route);
  };

  const handleLogout = () => {
    if (confirm("Apakah Anda yakin ingin logout?")) {
      localStorage.removeItem('currentUser');
      window.location.href = '/login';
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">

      {/* Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${
          sidebarOpen ? 'left-[264px]' : 'left-4'
        }`}
      >
        {sidebarOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M17 18L11 12L17 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 18L5 12L11 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7 6L13 12L7 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 6L19 12L13 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* SIDEBAR */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} bg-white/70 backdrop-blur-xl shadow-2xl border-r border-white/20 ${sidebarOpen ? 'p-6' : 'p-0'} relative overflow-hidden transition-all duration-300`}>
        {sidebarOpen && (
          <>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              {/* Logo */}
              <div className="mb-8 p-4 bg-gradient-to-br from-teal-400 via-emerald-400 to-cyan-500 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                <h1 className="text-white leading-tight">
                  <span className="text-2xl font-bold block mb-1">ACAS</span>
                  <span className="text-xs font-medium opacity-90 block">All Care About Stunting</span>
                </h1>
              </div>

              {/* Navigation */}
              <nav className="space-y-1.5">
                {menuItems.map(({ key, label, icon: Icon, color, route }) => (
                  <button
                    key={key}
                    onClick={() => handleMenuClick(route)}
                    className={`
                      group w-full px-4 py-3.5 rounded-xl text-left font-medium transition-all duration-300 relative overflow-hidden
                      ${menuAktif === key
                        ? `bg-gradient-to-r ${color} text-white shadow-lg scale-105`
                        : "hover:bg-gray-100/80 text-gray-700 hover:scale-102"}
                    `}
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <Icon size={20} className={menuAktif === key ? "animate-pulse" : ""} />
                      <span className="text-sm">{label}</span>
                    </div>
                    {menuAktif === key && (
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </>
        )}
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        {/* USER INFO BOX */}
        {currentUser && (
          <div className="mb-6 bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-600 rounded-2xl shadow-2xl p-6 text-white animate-[fadeIn_0.5s_ease-out]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 shadow-lg">
                  <User size={32} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium opacity-90 mb-1">Selamat Datang, {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}</p>
                  <h3 className="text-2xl font-bold mb-1">{currentUser.name}</h3>
                  <p className="text-sm opacity-80">{currentUser.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:scale-105 border border-white/30"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        )}

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">

          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            {/* Header */}
            <div className="mb-8 pb-6 border-b-2">
              <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Dashboard
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Ringkasan data sistem ACAS
              </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Total Anak */}
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Heart size={32} className="opacity-80" />
                  <span className="text-3xl font-bold">{stats.totalAnak}</span>
                </div>
                <h3 className="text-lg font-semibold">Total Anak</h3>
                <p className="text-sm opacity-90 mt-1">Data terdaftar</p>
              </div>

              {/* Laki-laki */}
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Users size={32} className="opacity-80" />
                  <span className="text-3xl font-bold">{stats.lakiLaki}</span>
                </div>
                <h3 className="text-lg font-semibold">Laki-laki</h3>
                <p className="text-sm opacity-90 mt-1">👦 Anak laki-laki</p>
              </div>

              {/* Perempuan */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Users size={32} className="opacity-80" />
                  <span className="text-3xl font-bold">{stats.perempuan}</span>
                </div>
                <h3 className="text-lg font-semibold">Perempuan</h3>
                <p className="text-sm opacity-90 mt-1">👧 Anak perempuan</p>
              </div>

              {/* Keluarga */}
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Users size={32} className="opacity-80" />
                  <span className="text-3xl font-bold">{stats.totalKeluarga}</span>
                </div>
                <h3 className="text-lg font-semibold">Keluarga</h3>
                <p className="text-sm opacity-90 mt-1">Total keluarga</p>
              </div>
            </div>

            {/* Tentang ACAS - HANYA DI DASHBOARD */}
            <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-blue-100 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Heart className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    Tentang ACAS
                  </h3>

                  <div className="text-gray-700 text-base leading-relaxed space-y-3">
                    <p>
                      ACAS <i>( All Care About Stunting )</i> Merupakan web yang digunakan untuk pendataan, pemantauan, dan pengelolaan data stunting pada balita secara terintegrasi guna mendukung upaya pencegahan dan penanganan stunting.
                    </p>

                    {/* Visi dan Misi */}
                    <div className="mt-4 space-y-2">
                      <p>
                        <span className="font-bold">Visi:</span> Mewujudkan generasi Indonesia yang sehat dan bebas stunting
                      </p>
                      <p>
                        <span className="font-bold">Misi:</span> Memberikan sistem monitoring yang mudah, akurat, dan terintegrasi untuk mendukung program pencegahan stunting
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fitur Utama */}
              <div className="mt-6 pt-6 border-t border-blue-200">
                <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Fitur Utama Sistem
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Sistem monitoring stunting terintegrasi</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Data real-time dan akurat</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Mudah digunakan dan dikelola</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">Laporan lengkap dan detail</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}
