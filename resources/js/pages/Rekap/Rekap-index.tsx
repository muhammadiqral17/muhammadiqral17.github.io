import React, { useState, useEffect } from "react";
import {
  Edit2,
  Trash2,
  Save,
  XCircle,
  PlusCircle,
  Eye,
  Heart,
  Users,
  Activity,
  BarChart3,
  FileText,
  UserCog,
  MapPin,
  Clock,
  TrendingUp,
  BookOpen,
  Building2,
  Calendar,
  Filter,
  Download,
  PieChart,
  User2,
  UserRound,
  LogOut,
  User,
  ShieldAlert,
} from "lucide-react";

interface Rekap {
  id: number;
  jumlah_balita: string;
  nama_posyandu: string;
  tahun: string;
  kategori: string;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

interface Props {
  rekaps?: Rekap[];
}

export default function RekapIndex({ rekaps = [] }: Props) {
  const dummyRekap: Rekap[] = [
    { id: 1, jumlah_balita: "45", nama_posyandu: "Posyandu Melati", tahun: "2025", kategori: "Stunting" },
    { id: 2, jumlah_balita: "38", nama_posyandu: "Posyandu Mawar", tahun: "2025", kategori: "Gizi Buruk" },
    { id: 3, jumlah_balita: "52", nama_posyandu: "Posyandu Anggrek", tahun: "2024", kategori: "Normal" },
    { id: 4, jumlah_balita: "29", nama_posyandu: "Posyandu Dahlia", tahun: "2025", kategori: "Gizi Kurang" },
  ];

  // ============================================
  // ROLE-BASED ACCESS CONTROL
  // ============================================
  const [accessDenied, setAccessDenied] = useState(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk data
  const [dataSementara, setDataSementara] = useState<Rekap[]>([]);
  const [nextId, setNextId] = useState(1000);
  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState<
    "dashboard" | "balita" | "ibu" | "ayah" | "keluarga" | "pengukuran" |
    "petugas" | "posyandu" | "desa" | "rekap" | "riwayat" | "gizi" | "stunting"
  >("rekap");
  const [editId, setEditId] = useState<number | null>(null);
  const [filterTahun, setFilterTahun] = useState<string>("semua");
  const [filterKategori, setFilterKategori] = useState<string>("semua");
  const [formData, setFormData] = useState({ jumlah_balita: '', nama_posyandu: '', tahun: '', kategori: '' });
  const [editFormData, setEditFormData] = useState({ jumlah_balita: '', nama_posyandu: '', tahun: '', kategori: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const kategoriOptions = ["Normal", "Gizi Kurang", "Gizi Buruk", "Stunting", "Wasting", "Obesitas"];

  // Cek akses halaman
  useEffect(() => {
    console.log('🔍 Checking page access...');

    try {
      const userStr = localStorage.getItem('currentUser');

      if (!userStr) {
        console.log('❌ Not logged in');
        window.location.href = '/login';
        return;
      }

      const user: CurrentUser = JSON.parse(userStr);
      console.log('👤 User:', user);
      setCurrentUser(user);

      if (user.role !== 'admin') {
        console.log('❌ Access denied');
        setAccessDenied(true);
      } else {
        console.log('✅ Access granted');
      }
    } catch (e) {
      console.error('Error:', e);
      window.location.href = '/login';
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load data dari localStorage
  useEffect(() => {
    if (!isLoading && !accessDenied && currentUser) {
      const savedData = localStorage.getItem('rekap_sementara');
      const savedNextId = localStorage.getItem('rekap_next_id');

      if (savedData) {
        try {
          setDataSementara(JSON.parse(savedData));
        } catch (e) {
          console.error('Error loading data:', e);
        }
      }

      if (savedNextId) {
        setNextId(Number.parseInt(savedNextId, 10));
      }
    }
  }, [isLoading, accessDenied, currentUser]);

  // Simpan data ke localStorage
  useEffect(() => {
    if (!isLoading && !accessDenied && currentUser) {
      if (dataSementara.length > 0) {
        localStorage.setItem('rekap_sementara', JSON.stringify(dataSementara));
        localStorage.setItem('rekap_next_id', nextId.toString());
      } else {
        localStorage.removeItem('rekap_sementara');
        localStorage.removeItem('rekap_next_id');
      }
    }
  }, [dataSementara, nextId, isLoading, accessDenied, currentUser]);

  useEffect(() => { setErrors({}); }, [mode]);

  const displayData = rekaps.length > 0 ? [...rekaps, ...dataSementara] : [...dummyRekap, ...dataSementara];

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3, color: "from-cyan-500 to-blue-500", route: null, allowedRoles: ['admin', 'kader'] },
    { key: "balita", label: "Data Anak", icon: Heart, color: "from-pink-500 to-rose-500", route: "/balitas", allowedRoles: ['admin', 'kader'] },
    { key: "ibu", label: "Data Ibu", icon: User2, color: "from-purple-500 to-pink-500", route: "/ibus", allowedRoles: ['admin', 'kader'] },
    { key: "ayah", label: "Data Ayah", icon: UserRound, color: "from-blue-500 to-cyan-500", route: "/ayahs", allowedRoles: ['admin', 'kader'] },
    { key: "keluarga", label: "Data Keluarga", icon: Users, color: "from-green-500 to-emerald-500", route: "/keluargas", allowedRoles: ['admin', 'kader'] },
    { key: "pengukuran", label: "Pengukuran", icon: Activity, color: "from-orange-500 to-yellow-500", route: "/pengukurans", allowedRoles: ['admin', 'kader'] },
    { key: "petugas", label: "Petugas", icon: UserCog, color: "from-indigo-500 to-purple-500", route: "/petugaskesehatans", allowedRoles: ['admin'] },
    { key: "desa", label: "Desa", icon: MapPin, color: "from-teal-500 to-green-500", route: "/desas", allowedRoles: ['admin'] },
    { key: "rekap", label: "Rekap Data", icon: FileText, color: "from-violet-500 to-purple-500", route: "/rekaps", allowedRoles: ['admin'] },
    { key: "riwayat", label: "Riwayat", icon: Clock, color: "from-amber-500 to-orange-500", route: "/riwayat_kesehatans", allowedRoles: ['admin', 'kader'] },
    { key: "gizi", label: "Status Gizi", icon: TrendingUp, color: "from-emerald-500 to-teal-500", route: "/status_gizis", allowedRoles: ['admin', 'kader'] },
    { key: "stunting", label: "Pendataan Stunting", icon: BookOpen, color: "from-red-500 to-pink-500", route: "/pendataan_stuntings", allowedRoles: ['admin', 'kader'] },
    { key: "posyandu", label: "Posyandu", icon: Building2, color: "from-emerald-500 to-cyan-500", route: "/posyandus", allowedRoles: ['admin'] },
  ];

  const handleMenuClick = (key: string, route: string | null) => {
    if (route) {
      window.location.href = route;
    } else {
      setMenuAktif(key as any);
    }
  };

  const handleLogout = () => {
    if (confirm("Apakah Anda yakin ingin logout?")) {
      localStorage.removeItem('currentUser');
      window.location.href = '/login';
    }
  };

  const handleClearDataSementara = () => {
    if (confirm("Hapus semua data sementara? Data dari server tidak akan terhapus.")) {
      setDataSementara([]);
      setNextId(1000);
      localStorage.removeItem('rekap_sementara');
      localStorage.removeItem('rekap_next_id');
      alert("✅ Data sementara berhasil dihapus!");
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const newErrors: Record<string, string> = {};
    if (!formData.jumlah_balita) newErrors.jumlah_balita = "Jumlah balita harus diisi";
    if (!formData.nama_posyandu) newErrors.nama_posyandu = "Nama posyandu harus diisi";
    if (!formData.tahun) newErrors.tahun = "Tahun harus diisi";
    if (!formData.kategori) newErrors.kategori = "Kategori harus dipilih";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newData: Rekap = { id: nextId, ...formData };
    setDataSementara([...dataSementara, newData]);
    setNextId(nextId + 1);
    setFormData({ jumlah_balita: '', nama_posyandu: '', tahun: '', kategori: '' });
    setMode("tampil");
    alert("✅ Data rekap berhasil ditambahkan!");
  };

  const handleEdit = (rk: Rekap) => {
    setEditId(rk.id);
    setEditFormData({ jumlah_balita: rk.jumlah_balita, nama_posyandu: rk.nama_posyandu, tahun: rk.tahun, kategori: rk.kategori });
  };

  const handleSave = (id: number) => {
    const idx = dataSementara.findIndex(item => item.id === id);
    if (idx === -1) {
      alert("⚠️ Data dari server tidak dapat diedit di halaman ini");
      setEditId(null);
      return;
    }
    const updated = [...dataSementara];
    updated[idx] = { ...updated[idx], ...editFormData };
    setDataSementara(updated);
    setEditId(null);
    alert("✅ Data berhasil diupdate!");
  };

  const handleCancelEdit = () => setEditId(null);

  const handleDelete = (id: number) => {
    if (!confirm("Hapus data rekap ini?")) return;
    const idx = dataSementara.findIndex(item => item.id === id);
    if (idx === -1) {
      alert("⚠️ Data dari server tidak dapat dihapus di halaman ini");
      return;
    }
    setDataSementara(dataSementara.filter(item => item.id !== id));
    alert("✅ Data berhasil dihapus!");
  };

  const filteredData = displayData.filter(item => {
    const matchTahun = filterTahun === "semua" || item.tahun === filterTahun;
    const matchKategori = filterKategori === "semua" || item.kategori === filterKategori;
    return matchTahun && matchKategori;
  });

  const uniqueYears = Array.from(new Set(displayData.map(item => item.tahun))).sort().reverse();
  const totalBalita = filteredData.reduce((sum, item) => sum + parseInt(item.jumlah_balita), 0);
  const totalPosyandu = new Set(filteredData.map(item => item.nama_posyandu)).size;

  const getKategoriColor = (kategori: string) => {
    const colors: Record<string, string> = {
      "Normal": "bg-green-100 text-green-700",
      "Stunting": "bg-red-100 text-red-700",
      "Gizi Buruk": "bg-orange-100 text-orange-700",
      "Gizi Kurang": "bg-yellow-100 text-yellow-700",
      "Wasting": "bg-purple-100 text-purple-700",
      "Obesitas": "bg-pink-100 text-pink-700"
    };
    return colors[kategori] || "bg-gray-100 text-gray-700";
  };

  const handleExportToExcel = () => {
    try {
      const headers = ["No", "Jumlah Balita", "Nama Posyandu", "Tahun", "Kategori"];
      const rows = filteredData.map((rk, i) => [i + 1, rk.jumlah_balita, rk.nama_posyandu, rk.tahun, rk.kategori]);
      const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
      const BOM = "\uFEFF";
      const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" });
      const date = new Date().toISOString().split('T')[0];
      const filename = `Rekap_Posyandu_${date}.csv`;
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      alert(`✅ Data berhasil di-export!\nFile: ${filename}\nTotal data: ${filteredData.length}`);
    } catch (error) {
      console.error("Error exporting data:", error);
      alert("❌ Gagal export data. Silakan coba lagi.");
    }
  };

  const visibleMenuItems = currentUser ? menuItems.filter(item =>
    item.allowedRoles.includes(currentUser.role)
  ) : [];

  // Access Denied Screen
  if (accessDenied && currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <ShieldAlert className="w-10 h-10 text-red-600" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">Akses Ditolak</h1>
          <p className="text-gray-600 mb-2">Maaf, Anda tidak memiliki izin untuk mengakses halaman ini.</p>
          <p className="text-sm text-gray-500 mb-6">
            Halaman <strong>Rekap Data</strong> hanya dapat diakses oleh <strong>Admin</strong>.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg mb-6 text-left">
            <p className="text-sm text-blue-700">
              <strong>User saat ini:</strong><br />
              Nama: {currentUser.name}<br />
              Role: {currentUser.role.toUpperCase()}
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/balitas'}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Kembali ke Dashboard
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('currentUser');
                window.location.href = '/login';
              }}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (isLoading || !currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Memuat...</p>
        </div>
      </div>
    );
  }

  // Main Component
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${sidebarOpen ? 'left-[264px]' : 'left-4'}`}
        title={sidebarOpen ? "Tutup Sidebar" : "Buka Sidebar"}
      >
        {sidebarOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17 18L11 12L17 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M11 18L5 12L11 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 6L13 12L7 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 6L19 12L13 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        )}
      </button>

      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} bg-white/70 backdrop-blur-xl shadow-2xl border-r border-white/20 ${sidebarOpen ? 'p-6' : 'p-0'} relative overflow-hidden transition-all duration-300`}>
        {sidebarOpen && (
          <>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="mb-8 p-4 bg-gradient-to-br from-teal-400 via-emerald-400 to-cyan-500 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                <h1 className="text-white leading-tight">
                  <span className="text-2xl font-bold block mb-1">ACAS</span>
                  <span className="text-xs font-medium opacity-90 block">All Care About Stunting</span>
                </h1>
              </div>
              <nav className="space-y-1.5">
                {visibleMenuItems.map(({ key, label, icon: Icon, color, route }) => (
                  <button key={key} onClick={() => handleMenuClick(key, route)}
                    className={`group w-full px-4 py-3.5 rounded-xl text-left font-medium transition-all duration-300 relative overflow-hidden ${menuAktif === key ? `bg-gradient-to-r ${color} text-white shadow-lg scale-105` : "hover:bg-gray-100/80 text-gray-700 hover:scale-102"}`}>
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

      <main className="flex-1 p-8">
        {/* USER INFO BOX */}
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

        {/* DASHBOARD */}
        {menuAktif === "dashboard" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="mb-8 pb-6 border-b-2">
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Dashboard
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Ringkasan data sistem ACAS
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <FileText size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{displayData.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Total Rekap</h3>
                  <p className="text-sm opacity-90 mt-1">Data rekap terdaftar</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Users size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{totalBalita}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Total Balita</h3>
                  <p className="text-sm opacity-90 mt-1">👶 Jumlah keseluruhan</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Building2 size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{totalPosyandu}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Posyandu</h3>
                  <p className="text-sm opacity-90 mt-1">🏥 Total posyandu</p>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Calendar size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{uniqueYears.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Tahun Data</h3>
                  <p className="text-sm opacity-90 mt-1">📅 Periode tercatat</p>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Informasi Sistem</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-violet-500 rounded-full"></div>
                    <span className="text-sm">Data rekap lengkap per posyandu</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Filter berdasarkan tahun dan kategori</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Export data ke Excel/CSV</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">Monitoring status gizi real-time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* REKAP DATA - FULL VERSION */}
        {menuAktif === "rekap" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-violet-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-400/10 to-indigo-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8 pb-6 border-b-2">
                <div>
                  <h2 className="text-4xl font-extrabold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                    Rekap Data Posyandu
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Kelola rekap data balita per posyandu • Total: {displayData.length} data
                    {dataSementara.length > 0 && <span className="ml-2 text-orange-600 font-semibold">({dataSementara.length} data tersimpan)</span>}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setMode("tampil")}
                    className={`px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300 ${mode === "tampil" ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white scale-105" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    <Eye size={18} /> Tampil
                  </button>
                  <button onClick={() => setMode("tambah")}
                    className={`px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300 ${mode === "tambah" ? "bg-gradient-to-r from-green-600 to-emerald-700 text-white scale-105" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    <PlusCircle size={18} /> Tambah
                  </button>
                  {dataSementara.length > 0 && (
                    <button onClick={handleClearDataSementara}
                      className="px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300 bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                      title="Hapus semua data sementara">
                      <Trash2 size={18} /> Reset Data
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90 mb-1">Total Balita</p>
                      <p className="text-3xl font-bold">{totalBalita}</p>
                    </div>
                    <Users size={40} className="opacity-80" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90 mb-1">Total Posyandu</p>
                      <p className="text-3xl font-bold">{totalPosyandu}</p>
                    </div>
                    <Building2 size={40} className="opacity-80" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90 mb-1">Data Tercatat</p>
                      <p className="text-3xl font-bold">{filteredData.length}</p>
                    </div>
                    <PieChart size={40} className="opacity-80" />
                  </div>
                </div>
              </div>

              {mode === "tambah" && (
                <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-2xl p-8 shadow-xl border border-purple-100 mb-8 animate-[fadeIn_0.3s_ease-out]">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <FileText className="text-purple-600" />
                    Tambah Data Rekap
                  </h3>
                  <form onSubmit={handleAdd} className="grid grid-cols-3 gap-6">
                    {Object.keys(errors).length > 0 && (
                      <div className="col-span-3 bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg">
                        <ul className="list-disc list-inside space-y-1">
                          {Object.entries(errors).map(([key, message]) => <li key={key} className="text-sm">{message}</li>)}
                        </ul>
                      </div>
                    )}
                    <div className="group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Users size={16} className="text-violet-600" />Jumlah Balita
                      </label>
                      <input type="number" className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none ${errors.jumlah_balita ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                        value={formData.jumlah_balita} onChange={(e) => setFormData({ ...formData, jumlah_balita: e.target.value })} placeholder="Contoh: 45" />
                    </div>
                    <div className="group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Building2 size={16} className="text-blue-600" />Nama Posyandu
                      </label>
                      <input type="text" className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none ${errors.nama_posyandu ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                        value={formData.nama_posyandu} onChange={(e) => setFormData({ ...formData, nama_posyandu: e.target.value })} placeholder="Contoh: Posyandu Melati" />
                    </div>
                    <div className="group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Calendar size={16} className="text-green-600" />Tahun
                      </label>
                      <input type="text" className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none ${errors.tahun ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                        value={formData.tahun} onChange={(e) => setFormData({ ...formData, tahun: e.target.value })} placeholder="Contoh: 2025" />
                    </div>
                    <div className="group col-span-3">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Filter size={16} className="text-orange-600" />Kategori
                      </label>
                      <select className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none ${errors.kategori ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                        value={formData.kategori} onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}>
                        <option value="">-- Pilih Kategori --</option>
                        {kategoriOptions.map(kat => <option key={kat} value={kat}>{kat}</option>)}
                      </select>
                    </div>
                    <div className="col-span-3">
                      <button type="submit" className="w-full mt-4 bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105">
                        Simpan Data
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {mode === "tampil" && (
                <div className="animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-6 mb-6 shadow-lg border border-purple-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Filter className="text-purple-600" size={20} />
                      <h3 className="font-bold text-gray-800">Filter Data</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Tahun</label>
                        <select className="w-full p-3 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none"
                          value={filterTahun} onChange={(e) => setFilterTahun(e.target.value)}>
                          <option value="semua">Semua Tahun</option>
                          {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Kategori</label>
                        <select className="w-full p-3 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 outline-none"
                          value={filterKategori} onChange={(e) => setFilterKategori(e.target.value)}>
                          <option value="semua">Semua Kategori</option>
                          {kategoriOptions.map(kat => <option key={kat} value={kat}>{kat}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                        <tr className="font-semibold">
                          {["No", "Jumlah Balita", "Nama Posyandu", "Tahun", "Kategori", "Aksi"].map(h => <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-100">
                        {filteredData.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-16 text-center">
                              <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                  <FileText className="text-gray-400" size={40} />
                                </div>
                                <p className="text-gray-500 font-medium">Tidak ada data rekap</p>
                                <p className="text-gray-400 text-sm">Klik "Tambah" untuk menambah data baru</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          filteredData.map((rk, i) => (
                            <tr key={rk.id} className="hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all">
                              <td className="p-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full font-semibold text-violet-700 text-sm">{i + 1}</span>
                              </td>
                              <td className="p-4">
                                {editId === rk.id ? (
                                  <input type="number" className="border-2 border-purple-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-200 outline-none"
                                    value={editFormData.jumlah_balita} onChange={(e) => setEditFormData({ ...editFormData, jumlah_balita: e.target.value })} />
                                ) : (
                                  <span className="font-bold text-violet-700 text-lg">{rk.jumlah_balita}</span>
                                )}
                              </td>
                              <td className="p-4">
                                {editId === rk.id ? (
                                  <input type="text" className="border-2 border-purple-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-200 outline-none"
                                    value={editFormData.nama_posyandu} onChange={(e) => setEditFormData({ ...editFormData, nama_posyandu: e.target.value })} />
                                ) : (
                                  <span className="font-semibold text-gray-800">{rk.nama_posyandu}</span>
                                )}
                              </td>
                              <td className="p-4">
                                {editId === rk.id ? (
                                  <input type="text" className="border-2 border-purple-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-200 outline-none"
                                    value={editFormData.tahun} onChange={(e) => setEditFormData({ ...editFormData, tahun: e.target.value })} />
                                ) : (
                                  <span className="text-gray-600 font-medium">{rk.tahun}</span>
                                )}
                              </td>
                              <td className="p-4">
                                {editId === rk.id ? (
                                  <select className="border-2 border-purple-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-200 outline-none"
                                    value={editFormData.kategori} onChange={(e) => setEditFormData({ ...editFormData, kategori: e.target.value })}>
                                    {kategoriOptions.map(kat => <option key={kat} value={kat}>{kat}</option>)}
                                  </select>
                                ) : (
                                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getKategoriColor(rk.kategori)}`}>{rk.kategori}</span>
                                )}
                              </td>
                              <td className="p-4">
                                <div className="flex gap-2">
                                  {editId === rk.id ? (
                                    <>
                                      <button onClick={() => handleSave(rk.id)}
                                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110" title="Simpan">
                                        <Save size={18} />
                                      </button>
                                      <button onClick={handleCancelEdit}
                                        className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110" title="Batal">
                                        <XCircle size={18} />
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button onClick={() => handleEdit(rk)}
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110" title="Edit">
                                        <Edit2 size={18} />
                                      </button>
                                      <button onClick={() => handleDelete(rk.id)}
                                        className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110" title="Hapus">
                                        <Trash2 size={18} />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button onClick={handleExportToExcel}
                      className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white rounded-xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                      <Download size={18} />
                      Export ke Excel ({filteredData.length} data)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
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
