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
  LogOut,
  User,
} from "lucide-react";

interface Balita {
  id: number;
  nama: string;
  jenis_kelamin: "L" | "P";
  tanggal_lahir: string;
  keluarga_id: number;
}

interface CustomPageProps extends InertiaPageProps {
  balitas: Balita[];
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

export default function BalitaIndex() {
  const { balitas = [], flash } = usePage<CustomPageProps>().props;

  // State untuk user yang sedang login
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  // State untuk menyimpan data sementara yang diinput user
  const [dataSementara, setDataSementara] = useState<Balita[]>([]);
  const [nextId, setNextId] = useState(1000);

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

  // Load data dari localStorage saat pertama kali mount
  useEffect(() => {
    const savedData = localStorage.getItem('balita_sementara');
    const savedNextId = localStorage.getItem('balita_next_id');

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
  }, []);

  useEffect(() => {
    if (dataSementara.length > 0) {
      localStorage.setItem('balita_sementara', JSON.stringify(dataSementara));
      localStorage.setItem('balita_next_id', nextId.toString());
    } else {
      localStorage.removeItem('balita_sementara');
      localStorage.removeItem('balita_next_id');
    }
  }, [dataSementara, nextId]);

  // Gabungkan data dari backend dengan data sementara
  const displayData = [...balitas, ...dataSementara];

  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState<
    "dashboard" | "balita" | "ibu" | "ayah" | "keluarga" | "pengukuran" |
    "petugas" | "posyandu" | "desa" | "rekap" | "riwayat" | "gizi" | "stunting"
  >("balita");

  const [namaBaru, setNamaBaru] = useState("");
  const [kelaminBaru, setKelaminBaru] = useState<"L" | "P">("L");
  const [tglBaru, setTglBaru] = useState("");
  const [keluargaBaru, setKeluargaBaru] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<Balita>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setValidationErrors({});
  }, [mode]);

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3, color: "from-cyan-500 to-blue-500", route: null },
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

  const handleMenuClick = (key: string, route: string | null) => {
    if (route) {
      router.visit(route);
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
      localStorage.removeItem('balita_sementara');
      localStorage.removeItem('balita_next_id');
      alert("✅ Data sementara berhasil dihapus!");
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});

    const errors: Record<string, string> = {};
    if (!namaBaru.trim()) errors.nama = "Nama harus diisi";
    if (!tglBaru) errors.tanggal_lahir = "Tanggal lahir harus diisi";
    if (!keluargaBaru) errors.keluarga_id = "ID Keluarga harus diisi";

    if (keluargaBaru) {
      const idKeluargaBaru = Number.parseInt(keluargaBaru, 10);
      const idSudahDigunakan = displayData.some(item => item.keluarga_id === idKeluargaBaru);

      if (idSudahDigunakan) {
        errors.keluarga_id = "❌ ID Keluarga sudah digunakan! Gunakan ID yang lain.";
      }
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const dataBaru: Balita = {
      id: nextId,
      nama: namaBaru,
      jenis_kelamin: kelaminBaru,
      tanggal_lahir: tglBaru,
      keluarga_id: Number.parseInt(keluargaBaru, 10),
    };

    setDataSementara([...dataSementara, dataBaru]);
    setNextId(nextId + 1);

    setNamaBaru("");
    setKelaminBaru("L");
    setTglBaru("");
    setKeluargaBaru("");
    setMode("tampil");

    alert("✅ Data berhasil ditambahkan!");
  };

  const handleEdit = (b: Balita) => {
    setEditId(b.id);
    setEditData({ ...b });
  };

  const handleSave = (id: number) => {
    const indexSementara = dataSementara.findIndex(item => item.id === id);

    if (indexSementara === -1) {
      setIsSubmitting(true);
      router.put(
        `/balitas/${id}`,
        {
          nama: editData.nama,
          jenis_kelamin: editData.jenis_kelamin,
          tanggal_lahir: editData.tanggal_lahir,
          keluarga_id: editData.keluarga_id,
        },
        {
          onSuccess: () => {
            setEditId(null);
            setEditData({});
            router.reload({ only: ['balitas', 'flash'] });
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
      if (editData.keluarga_id) {
        const idSudahDigunakan = displayData.some(
          item => item.keluarga_id === editData.keluarga_id && item.id !== id
        );

        if (idSudahDigunakan) {
          alert("❌ ID Keluarga sudah digunakan! Gunakan ID yang lain.");
          return;
        }
      }

      const updatedData = [...dataSementara];
      updatedData[indexSementara] = {
        ...updatedData[indexSementara],
        nama: editData.nama || updatedData[indexSementara].nama,
        jenis_kelamin: editData.jenis_kelamin || updatedData[indexSementara].jenis_kelamin,
        tanggal_lahir: editData.tanggal_lahir || updatedData[indexSementara].tanggal_lahir,
        keluarga_id: editData.keluarga_id || updatedData[indexSementara].keluarga_id,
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
        router.delete(`/balitas/${id}`, {
          onSuccess: () => {
            router.reload({ only: ['balitas', 'flash'] });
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
              {/* Logo Section */}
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
                <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Heart size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{displayData.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Total Anak</h3>
                  <p className="text-sm opacity-90 mt-1">Data terdaftar</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Users size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">
                      {displayData.filter(b => b.jenis_kelamin === 'L').length}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">Laki-laki</h3>
                  <p className="text-sm opacity-90 mt-1">👦 Anak laki-laki</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Users size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">
                      {displayData.filter(b => b.jenis_kelamin === 'P').length}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">Perempuan</h3>
                  <p className="text-sm opacity-90 mt-1">👧 Anak perempuan</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Users size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">
                      {new Set(displayData.map(b => b.keluarga_id)).size}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">Keluarga</h3>
                  <p className="text-sm opacity-90 mt-1">Total keluarga</p>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Informasi Sistem</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Sistem monitoring stunting terintegrasi</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Data real-time dan akurat</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Mudah digunakan dan dikelola</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">Laporan lengkap dan detail</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DATA ANAK */}
        {menuAktif === "balita" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">

            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-400/10 to-orange-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8 pb-6 border-b-2 border-gradient">
                <div>
                  <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Data Anak
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Kelola data anak dengan mudah • Total: {displayData.length} data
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
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white scale-105 shadow-blue-300"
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
                <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-8 shadow-xl border border-blue-100 animate-[fadeIn_0.3s_ease-out]">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <PlusCircle className="text-green-600" />
                    Tambah Data Baru
                  </h3>

                  <form onSubmit={handleAdd} className="grid grid-cols-2 gap-6">

                    {validationErrors && Object.keys(validationErrors).length > 0 && (
                      <div className="col-span-2 bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg shadow-sm">
                        <ul className="list-disc list-inside space-y-1">
                          {Object.entries(validationErrors).map(([key, message]) => (
                            <li key={key} className="text-sm">{message}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="group">
                      <label htmlFor="nama_balita" className="font-semibold text-gray-700 mb-2 block text-sm">Nama Balita</label>
                      <input
                        id="nama_balita"
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                          ${validationErrors?.nama ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                        value={namaBaru}
                        onChange={(e) => setNamaBaru(e.target.value)}
                        placeholder="Masukkan nama..."
                      />
                      {validationErrors?.nama && (
                        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                          <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                          {validationErrors.nama}
                        </p>
                      )}
                    </div>

                    <div className="group">
                      <label htmlFor="jenis_kelamin" className="font-semibold text-gray-700 mb-2 block text-sm">Jenis Kelamin</label>
                      <select
                        id="jenis_kelamin"
                        className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none border-gray-200 group-hover:border-blue-300"
                        value={kelaminBaru}
                        onChange={(e) => setKelaminBaru(e.target.value as "L" | "P")}
                      >
                        <option value="L">👦 Laki-laki</option>
                        <option value="P">👧 Perempuan</option>
                      </select>
                    </div>

                    <div className="group">
                      <label htmlFor="tanggal_lahir" className="font-semibold text-gray-700 mb-2 block text-sm">Tanggal Lahir</label>
                      <input
                        id="tanggal_lahir"
                        type="date"
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                          ${validationErrors?.tanggal_lahir ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                        value={tglBaru}
                        onChange={(e) => setTglBaru(e.target.value)}
                      />
                      {validationErrors?.tanggal_lahir && (
                        <p className="text-red-500 text-xs mt-1.5">{validationErrors.tanggal_lahir}</p>
                      )}
                    </div>

                    <div className="group">
                      <label htmlFor="keluarga_id" className="font-semibold text-gray-700 mb-2 block text-sm">ID Keluarga</label>
                      <input
                        id="keluarga_id"
                        type="number"
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                          ${validationErrors?.keluarga_id ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                        value={keluargaBaru}
                        onChange={(e) => setKeluargaBaru(e.target.value)}
                        placeholder="Masukkan ID..."
                      />
                      {validationErrors?.keluarga_id && (
                        <p className="text-red-500 text-xs mt-1.5">{validationErrors.keluarga_id}</p>
                      )}
                    </div>

                    <div className="col-span-2">
                      <button
                        type="submit"
                        className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800
                          text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        ✓ Simpan Data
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
                      <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <tr className="font-semibold">
                          {["No", "Nama", "Jenis Kelamin", "Tgl Lahir", "ID Keluarga", "Aksi"].map((h) => (
                            <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="bg-white divide-y divide-gray-100">
                        {displayData.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-16 text-center">
                              <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                  <FileText className="text-gray-400" size={40} />
                                </div>
                                <p className="text-gray-500 font-medium">Tidak ada data balita</p>
                                <p className="text-gray-400 text-sm">Klik tombol "Tambah" untuk menambah data baru</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          displayData.map((b, i) => (
                            <tr
                              key={b.id}
                              className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group"
                            >
                              <td className="p-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full font-semibold text-blue-700 text-sm">
                                  {i + 1}
                                </span>
                              </td>

                              <td className="p-4">
                                {editId === b.id ? (
                                  <input
                                    className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                    value={editData.nama || ""}
                                    onChange={(e) => setEditData({ ...editData, nama: e.target.value })}
                                  />
                                ) : (
                                  <span className="font-medium text-gray-800">{b.nama}</span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === b.id ? (
                                  <select
                                    className="border-2 border-blue-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-200 outline-none"
                                    value={editData.jenis_kelamin || ""}
                                    onChange={(e) =>
                                      setEditData({ ...editData, jenis_kelamin: e.target.value as any })
                                    }
                                  >
                                    <option value="L">👦 L</option>
                                    <option value="P">👧 P</option>
                                  </select>
                                ) : (
                                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                                    b.jenis_kelamin === 'L'
                                      ? 'bg-blue-100 text-blue-700'
                                      : 'bg-pink-100 text-pink-700'
                                  }`}>
                                    {b.jenis_kelamin === 'L' ? '👦 Laki-laki' : '👧 Perempuan'}
                                  </span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === b.id ? (
                                  <input
                                    type="date"
                                    className="border-2 border-blue-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-200 outline-none"
                                    value={editData.tanggal_lahir || ""}
                                    onChange={(e) =>
                                      setEditData({ ...editData, tanggal_lahir: e.target.value })
                                    }
                                  />
                                ) : (
                                  <span className="text-gray-600">{b.tanggal_lahir}</span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === b.id ? (
                                  <input
                                    type="number"
                                    className="border-2 border-blue-300 p-2 rounded-lg w-24 focus:ring-2 focus:ring-blue-200 outline-none"
                                    value={editData.keluarga_id || ""}
                                    onChange={(e) =>
                                      setEditData({ ...editData, keluarga_id: Number.parseInt(e.target.value, 10) })
                                    }
                                  />
                                ) : (
                                  <span className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg font-bold text-purple-700">
                                    {b.keluarga_id}
                                  </span>
                                )}
                              </td>

                              <td className="p-4">
                                <div className="flex gap-2">
                                  {editId === b.id ? (
                                    <>
                                      <button
                                        onClick={() => handleSave(b.id)}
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
                                        onClick={() => handleEdit(b)}
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Edit"
                                      >
                                        <Edit2 size={18} />
                                      </button>

                                      <button
                                        onClick={() => handleDelete(b.id)}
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

        {/* DATA POSYANDU */}
        {menuAktif === "posyandu" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-rose-400/10 to-red-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-red-400/10 to-pink-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="mb-8 pb-6 border-b-2">
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-rose-600 to-red-600 bg-clip-text text-transparent">
                  Data Posyandu
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Kelola data posyandu di wilayah Anda
                </p>
              </div>

              <div className="text-center py-20">
                <Building2 size={80} className="mx-auto text-gray-300 mb-6" />
                <p className="text-gray-500 text-lg font-medium">Fitur Data Posyandu</p>
                <p className="text-gray-400 text-sm mt-2">Halaman ini sedang dalam pengembangan</p>
              </div>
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
      `}</style>
    </div>
  );
}
