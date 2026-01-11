import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import type { PageProps as InertiaPageProps } from '@inertiajs/core';
import {
  Edit2,
  Trash2,
  Save,
  XCircle,
  PlusCircle,
  Eye,
  Heart,
  Users,
  UserRound,
  User2,
  Activity,
  BarChart3,
  FileText,
  UserCog,
  MapPin,
  Clock,
  TrendingUp,
  BookOpen,
  Building2,
  Phone,
  LogOut,
  User,
  ShieldAlert,
} from "lucide-react";

interface Desa {
  id: number;
  nama_posyandu: string;
  alamat_posyandu: string;
  kontak: string;
  created_at?: string;
  updated_at?: string;
}

interface CustomPageProps extends InertiaPageProps {
  desas: Desa[];
  flash?: {
    success?: string;
    error?: string;
  };
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

export default function DesaIndex() {
  const { desas = [], flash } = usePage<CustomPageProps>().props;

  // ============================================
  // ROLE-BASED ACCESS CONTROL
  // ============================================
  const [accessDenied, setAccessDenied] = useState(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk data
  const [dataSementara, setDataSementara] = useState<Desa[]>([]);
  const [nextId, setNextId] = useState(1000);
  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState<
    "dashboard" | "balita" | "ibu" | "ayah" | "keluarga" | "pengukuran" |
    "petugas" | "posyandu" | "desa" | "rekap" | "riwayat" | "gizi" | "stunting"
  >("desa");

  const [namaPosyanduBaru, setNamaPosyanduBaru] = useState("");
  const [alamatPosyanduBaru, setAlamatPosyanduBaru] = useState("");
  const [kontakBaru, setKontakBaru] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<Desa>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Cek akses halaman
  useEffect(() => {
    console.log('🔍 Checking page access for /desas...');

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
        console.log('❌ Access denied - Admin only');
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
      const savedData = localStorage.getItem('desa_sementara');
      const savedNextId = localStorage.getItem('desa_next_id');

      if (savedData) {
        try {
          setDataSementara(JSON.parse(savedData));
        } catch (e) {
          console.error('Error loading data from localStorage:', e);
        }
      }

      if (savedNextId) {
        setNextId(Number.parseInt(savedNextId, 10));
      }
    }
  }, [isLoading, accessDenied, currentUser]);

  // Simpan ke localStorage
  useEffect(() => {
    if (!isLoading && !accessDenied && currentUser) {
      if (dataSementara.length > 0) {
        localStorage.setItem('desa_sementara', JSON.stringify(dataSementara));
        localStorage.setItem('desa_next_id', nextId.toString());
      } else {
        localStorage.removeItem('desa_sementara');
        localStorage.removeItem('desa_next_id');
      }
    }
  }, [dataSementara, nextId, isLoading, accessDenied, currentUser]);

  useEffect(() => {
    setValidationErrors({});
  }, [mode]);

  const displayData = [...desas, ...dataSementara];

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
      localStorage.removeItem('desa_sementara');
      localStorage.removeItem('desa_next_id');
      alert("✅ Data sementara berhasil dihapus!");
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});

    const errors: Record<string, string> = {};
    if (!namaPosyanduBaru.trim()) errors.nama_posyandu = "Nama Posyandu harus diisi";
    if (!alamatPosyanduBaru.trim()) errors.alamat_posyandu = "Alamat harus diisi";
    if (!kontakBaru.trim()) errors.kontak = "Kontak harus diisi";

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const dataBaru: Desa = {
      id: nextId,
      nama_posyandu: namaPosyanduBaru,
      alamat_posyandu: alamatPosyanduBaru,
      kontak: kontakBaru,
    };

    setDataSementara([...dataSementara, dataBaru]);
    setNextId(nextId + 1);
    setNamaPosyanduBaru("");
    setAlamatPosyanduBaru("");
    setKontakBaru("");
    setMode("tampil");
    alert("✅ Data berhasil ditambahkan!");
  };

  const handleEdit = (d: Desa) => {
    setEditId(d.id);
    setEditData({ ...d });
  };

  const handleSave = (id: number) => {
    const indexSementara = dataSementara.findIndex(item => item.id === id);

    if (indexSementara === -1) {
      setIsSubmitting(true);
      router.put(
        `/desas/${id}`,
        {
          nama_posyandu: editData.nama_posyandu,
          alamat_posyandu: editData.alamat_posyandu,
          kontak: editData.kontak,
        },
        {
          onSuccess: () => {
            setEditId(null);
            setEditData({});
            router.reload({ only: ['desas', 'flash'] });
          },
          onError: (errors) => {
            console.error("Update errors:", errors);
          },
          onFinish: () => {
            setIsSubmitting(false);
          },
        }
      );
    } else {
      const updatedData = [...dataSementara];
      updatedData[indexSementara] = {
        ...updatedData[indexSementara],
        nama_posyandu: editData.nama_posyandu || updatedData[indexSementara].nama_posyandu,
        alamat_posyandu: editData.alamat_posyandu || updatedData[indexSementara].alamat_posyandu,
        kontak: editData.kontak || updatedData[indexSementara].kontak,
      };
      setDataSementara(updatedData);
      setEditId(null);
      setEditData({});
      alert("✅ Data berhasil diupdate!");
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Hapus data ini?")) {
      const indexSementara = dataSementara.findIndex(item => item.id === id);

      if (indexSementara === -1) {
        router.delete(`/desas/${id}`, {
          onSuccess: () => {
            router.reload({ only: ['desas', 'flash'] });
          },
          onError: (errors) => {
            console.error("Delete error:", errors);
          },
        });
      } else {
        const updatedData = dataSementara.filter(item => item.id !== id);
        setDataSementara(updatedData);
        alert("✅ Data berhasil dihapus!");
      }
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
            Halaman <strong>Desa</strong> hanya dapat diakses oleh <strong>Admin</strong>.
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

      {/* FLASH MESSAGES */}
      {flash?.success && (
        <div className="fixed top-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-[slideInRight_0.3s_ease-out] flex items-center gap-3">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="font-medium">{flash.success}</span>
        </div>
      )}

      {flash?.error && (
        <div className="fixed top-6 right-6 bg-gradient-to-r from-red-500 to-rose-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-[slideInRight_0.3s_ease-out] flex items-center gap-3">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="font-medium">{flash.error}</span>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${
          sidebarOpen ? 'left-[264px]' : 'left-4'
        }`}
        title={sidebarOpen ? "Tutup Sidebar" : "Buka Sidebar"}
      >
        {sidebarOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 18L11 12L17 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 18L5 12L11 6" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <div className="mb-8 p-4 bg-gradient-to-br from-teal-400 via-emerald-400 to-cyan-500 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                <h1 className="text-white leading-tight">
                  <span className="text-2xl font-bold block mb-1">ACAS</span>
                  <span className="text-xs font-medium opacity-90 block">All Care About Stunting</span>
                </h1>
              </div>

              <nav className="space-y-1.5">
                {visibleMenuItems.map(({ key, label, icon: Icon, color, route }) => (
                  <button
                    key={key}
                    onClick={() => handleMenuClick(key, route)}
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

      {/* MAIN */}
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-teal-500 to-green-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <MapPin size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{displayData.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Total Desa</h3>
                  <p className="text-sm opacity-90 mt-1">Data Posyandu terdaftar</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Building2 size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{displayData.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Posyandu Aktif</h3>
                  <p className="text-sm opacity-90 mt-1">🏥 Posyandu beroperasi</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Phone size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{displayData.filter(d => d.kontak).length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Kontak Tersedia</h3>
                  <p className="text-sm opacity-90 mt-1">📞 Nomor yang terdata</p>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-teal-50 to-green-50 rounded-2xl p-6 border border-teal-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Informasi Sistem</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    <span className="text-sm">Data posyandu lengkap dan terverifikasi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Informasi kontak terkini</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Alamat posyandu akurat</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Sistem terintegrasi dengan data lainnya</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DATA DESA/POSYANDU */}
        {menuAktif === "desa" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-teal-400/10 to-green-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-400/10 to-emerald-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8 pb-6 border-b-2 border-gradient">
                <div>
                  <h2 className="text-4xl font-extrabold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                    Data Desa
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Kelola data desa dengan mudah • Total: {displayData.length} data
                    {dataSementara.length > 0 && (
                      <span className="ml-2 text-orange-600 font-semibold">
                        ({dataSementara.length} data tersimpan)
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setMode("tampil")}
                    className={`
                      px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300
                      ${mode === "tampil"
                        ? "bg-gradient-to-r from-teal-600 to-green-700 text-white scale-105 shadow-teal-300"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"}
                    `}
                  >
                    <Eye size={18} /> Tampil
                  </button>

                  <button
                    onClick={() => setMode("tambah")}
                    className={`
                      px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300
                      ${mode === "tambah"
                        ? "bg-gradient-to-r from-green-600 to-emerald-700 text-white scale-105 shadow-green-300"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"}
                    `}
                  >
                    <PlusCircle size={18} /> Tambah
                  </button>

                  {dataSementara.length > 0 && (
                    <button
                      onClick={handleClearDataSementara}
                      className="px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300
                        bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                      title="Hapus semua data sementara"
                    >
                      <Trash2 size={18} /> Reset Data
                    </button>
                  )}
                </div>
              </div>

              {/* FORM TAMBAH */}
              {mode === "tambah" && (
                <div className="bg-gradient-to-br from-white to-teal-50/50 rounded-2xl p-8 shadow-xl border border-teal-100 animate-[fadeIn_0.3s_ease-out]">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <PlusCircle className="text-green-600" />
                    Tambah Data Desa Baru
                  </h3>

                  <form onSubmit={handleAdd} className="grid grid-cols-1 gap-6">
                    {validationErrors && Object.keys(validationErrors).length > 0 && (
                      <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg shadow-sm">
                        <ul className="list-disc list-inside space-y-1">
                          {Object.entries(validationErrors).map(([key, message]) => (
                            <li key={key} className="text-sm">{message}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="group">
                      <label htmlFor="nama_posyandu" className="font-semibold text-gray-700 mb-2 block text-sm">
                        Nama Posyandu
                      </label>
                      <input
                        id="nama_posyandu"
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-teal-200 focus:border-teal-400 outline-none
                          ${validationErrors?.nama_posyandu ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-teal-300'}`}
                        value={namaPosyanduBaru}
                        onChange={(e) => setNamaPosyanduBaru(e.target.value)}
                        placeholder="Masukkan nama posyandu..."
                      />
                      {validationErrors?.nama_posyandu && (
                        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                          <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                          {validationErrors.nama_posyandu}
                        </p>
                      )}
                    </div>

                    <div className="group">
                      <label htmlFor="alamat_posyandu" className="font-semibold text-gray-700 mb-2 block text-sm">
                        Alamat Posyandu
                      </label>
                      <textarea
                        id="alamat_posyandu"
                        rows={3}
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-teal-200 focus:border-teal-400 outline-none
                          ${validationErrors?.alamat_posyandu ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-teal-300'}`}
                        value={alamatPosyanduBaru}
                        onChange={(e) => setAlamatPosyanduBaru(e.target.value)}
                        placeholder="Masukkan alamat lengkap..."
                      />
                      {validationErrors?.alamat_posyandu && (
                        <p className="text-red-500 text-xs mt-1.5">{validationErrors.alamat_posyandu}</p>
                      )}
                    </div>

                    <div className="group">
                      <label htmlFor="kontak" className="font-semibold text-gray-700 mb-2 block text-sm">
                        Kontak
                      </label>
                      <input
                        id="kontak"
                        type="text"
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-teal-200 focus:border-teal-400 outline-none
                          ${validationErrors?.kontak ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-teal-300'}`}
                        value={kontakBaru}
                        onChange={(e) => setKontakBaru(e.target.value)}
                        placeholder="Masukkan nomor telepon/WA..."
                      />
                      {validationErrors?.kontak && (
                        <p className="text-red-500 text-xs mt-1.5">{validationErrors.kontak}</p>
                      )}
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800
                          text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        Simpan Data
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TABEL */}
              {mode === "tampil" && (
                <div className="animate-[fadeIn_0.3s_ease-out]">
                  <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-teal-600 to-green-600 text-white">
                        <tr className="font-semibold">
                          {["No", "Nama Posyandu", "Alamat", "Kontak", "Aksi"].map((h) => (
                            <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="bg-white divide-y divide-gray-100">
                        {displayData.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="p-16 text-center">
                              <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                  <MapPin className="text-gray-400" size={40} />
                                </div>
                                <p className="text-gray-500 font-medium">Tidak ada data desa</p>
                                <p className="text-gray-400 text-sm">Klik tombol "Tambah" untuk menambah data baru</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          displayData.map((d, i) => (
                            <tr
                              key={d.id}
                              className="hover:bg-gradient-to-r hover:from-teal-50 hover:to-green-50 transition-all duration-300 group"
                            >
                              <td className="p-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-teal-100 to-green-100 rounded-full font-semibold text-teal-700 text-sm">
                                  {i + 1}
                                </span>
                              </td>

                              <td className="p-4">
                                {editId === d.id ? (
                                  <input
                                    className="border-2 border-teal-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-teal-200 outline-none"
                                    value={editData.nama_posyandu || ""}
                                    onChange={(e) => setEditData({ ...editData, nama_posyandu: e.target.value })}
                                  />
                                ) : (
                                  <span className="font-medium text-gray-800 flex items-center gap-2">
                                    <Building2 size={16} className="text-teal-600" />
                                    {d.nama_posyandu}
                                  </span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === d.id ? (
                                  <textarea
                                    rows={2}
                                    className="border-2 border-teal-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-teal-200 outline-none"
                                    value={editData.alamat_posyandu || ""}
                                    onChange={(e) => setEditData({ ...editData, alamat_posyandu: e.target.value })}
                                  />
                                ) : (
                                  <span className="text-gray-600 flex items-start gap-2">
                                    <MapPin size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                                    <span className="line-clamp-2">{d.alamat_posyandu}</span>
                                  </span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === d.id ? (
                                  <input
                                    type="text"
                                    className="border-2 border-teal-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-teal-200 outline-none"
                                    value={editData.kontak || ""}
                                    onChange={(e) => setEditData({ ...editData, kontak: e.target.value })}
                                  />
                                ) : (
                                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">
                                    <Phone size={14} />
                                    {d.kontak}
                                  </span>
                                )}
                              </td>

                              <td className="p-4">
                                <div className="flex gap-2">
                                  {editId === d.id ? (
                                    <>
                                      <button
                                        onClick={() => handleSave(d.id)}
                                        disabled={isSubmitting}
                                        className={`bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110
                                          ${isSubmitting ? 'opacity-50 cursor-not-allowed scale-100' : ''}`}
                                        title="Simpan"
                                      >
                                        <Save size={18} />
                                      </button>

                                      <button
                                        onClick={() => setEditId(null)}
                                        disabled={isSubmitting}
                                        className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Batal"
                                      >
                                        <XCircle size={18} />
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => handleEdit(d)}
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Edit"
                                      >
                                        <Edit2 size={18} />
                                      </button>

                                      <button
                                        onClick={() => handleDelete(d.id)}
                                        className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Hapus"
                                      >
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

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .scale-102 {
          transform: scale(1.02);
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
