import React, { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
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
  Stethoscope,
  Syringe,
  ClipboardList,
  Building2,
  LogOut,
  User,
  User2,
  UserRound,
} from "lucide-react";

interface Balita {
  id: number;
  nama: string;
}

interface RiwayatKesehatan {
  id: number;
  balita_id: number;
  riwayat_penyakit: string | null;
  imunisasi: string | null;
  catatan: string | null;
  balita?: Balita;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

interface Props {
  riwayatKesehatans?: RiwayatKesehatan[];
  balitas?: Balita[];
}

export default function RiwayatKesehatanIndex({ riwayatKesehatans = [], balitas = [] }: Props) {
  // DATA DUMMY
  const dummyBalitas: Balita[] = [
    { id: 1, nama: "Ahmad Fauzi" },
    { id: 2, nama: "Siti Aminah" },
    { id: 3, nama: "Budi Santoso" },
    { id: 4, nama: "Dewi Lestari" },
    { id: 5, nama: "Rina Kartika" },
  ];

  const dummyRiwayat: RiwayatKesehatan[] = [
    {
      id: 1,
      balita_id: 1,
      riwayat_penyakit: "Demam tinggi, Batuk kering",
      imunisasi: "BCG, Hepatitis B, Polio 1-4",
      catatan: "Pemeriksaan rutin bulan Januari 2025",
      balita: { id: 1, nama: "Ahmad Fauzi" }
    },
    {
      id: 2,
      balita_id: 2,
      riwayat_penyakit: "Diare ringan",
      imunisasi: "DPT 1-3, Campak",
      catatan: "Sudah sembuh, kontrol minggu depan",
      balita: { id: 2, nama: "Siti Aminah" }
    },
  ];

  // State untuk user yang sedang login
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

  // Load data dari localStorage atau gunakan dummy
  const loadRiwayatFromStorage = (): RiwayatKesehatan[] => {
    try {
      const stored = localStorage.getItem('riwayat_kesehatan_data');
      if (stored) {
        return JSON.parse(stored);
      }
      return riwayatKesehatans.length > 0 ? riwayatKesehatans : dummyRiwayat;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return dummyRiwayat;
    }
  };

  const loadNextIdFromStorage = (): number => {
    try {
      const stored = localStorage.getItem('riwayat_kesehatan_next_id');
      return stored ? parseInt(stored, 10) : 1000;
    } catch (error) {
      return 1000;
    }
  };

  // State untuk data lokal
  const [localBalitas] = useState<Balita[]>(balitas.length > 0 ? balitas : dummyBalitas);
  const [localRiwayat, setLocalRiwayat] = useState<RiwayatKesehatan[]>(loadRiwayatFromStorage());
  const [nextId, setNextId] = useState(loadNextIdFromStorage());

  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState<
    "dashboard" | "balita" | "ibu" | "ayah" | "keluarga" | "pengukuran" |
    "petugas" | "posyandu" | "desa" | "rekap" | "riwayat" | "gizi" | "stunting"
  >("riwayat");
  const [editId, setEditId] = useState<number | null>(null);

  // Form data
  const [formData, setFormData] = useState({
    balita_id: '',
    riwayat_penyakit: '',
    imunisasi: '',
    catatan: '',
  });

  // Edit form data
  const [editFormData, setEditFormData] = useState({
    balita_id: 0,
    riwayat_penyakit: '',
    imunisasi: '',
    catatan: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Save ke localStorage setiap kali localRiwayat berubah
  useEffect(() => {
    try {
      localStorage.setItem('riwayat_kesehatan_data', JSON.stringify(localRiwayat));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [localRiwayat]);

  // Save nextId ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem('riwayat_kesehatan_next_id', nextId.toString());
    } catch (error) {
      console.error('Error saving nextId to localStorage:', error);
    }
  }, [nextId]);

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

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validasi
    const newErrors: Record<string, string> = {};
    if (!formData.balita_id) {
      newErrors.balita_id = "Balita harus dipilih";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Tambah data baru
    const balitaSelected = localBalitas.find(b => b.id === Number(formData.balita_id));
    const newData: RiwayatKesehatan = {
      id: nextId,
      balita_id: Number(formData.balita_id),
      riwayat_penyakit: formData.riwayat_penyakit || null,
      imunisasi: formData.imunisasi || null,
      catatan: formData.catatan || null,
      balita: balitaSelected,
    };

    setLocalRiwayat([...localRiwayat, newData]);
    setNextId(nextId + 1);

    // Reset form
    setFormData({
      balita_id: '',
      riwayat_penyakit: '',
      imunisasi: '',
      catatan: '',
    });
    setMode("tampil");
    alert("✅ Data riwayat kesehatan berhasil ditambahkan!");
  };

  const handleEdit = (rk: RiwayatKesehatan) => {
    setEditId(rk.id);
    setEditFormData({
      balita_id: rk.balita_id,
      riwayat_penyakit: rk.riwayat_penyakit || '',
      imunisasi: rk.imunisasi || '',
      catatan: rk.catatan || '',
    });
  };

  const handleSave = (id: number) => {
    const updatedRiwayat = localRiwayat.map(item => {
      if (item.id === id) {
        const balitaSelected = localBalitas.find(b => b.id === editFormData.balita_id);
        return {
          ...item,
          balita_id: editFormData.balita_id,
          riwayat_penyakit: editFormData.riwayat_penyakit || null,
          imunisasi: editFormData.imunisasi || null,
          catatan: editFormData.catatan || null,
          balita: balitaSelected,
        };
      }
      return item;
    });

    setLocalRiwayat(updatedRiwayat);
    setEditId(null);
    alert("✅ Data berhasil diupdate!");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditFormData({
      balita_id: 0,
      riwayat_penyakit: '',
      imunisasi: '',
      catatan: '',
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Hapus data riwayat kesehatan ini?")) {
      const updatedRiwayat = localRiwayat.filter(item => item.id !== id);
      setLocalRiwayat(updatedRiwayat);
      alert("✅ Data berhasil dihapus!");
    }
  };

  const handleClearAllData = () => {
    if (confirm("Hapus semua data riwayat kesehatan? Tindakan ini tidak dapat dibatalkan!")) {
      localStorage.removeItem('riwayat_kesehatan_data');
      localStorage.removeItem('riwayat_kesehatan_next_id');
      setLocalRiwayat(dummyRiwayat);
      setNextId(1000);
      alert("✅ Semua data telah dihapus dan direset ke data awal!");
    }
  };

  const getBalitaNama = (balitaId: number) => {
    const balita = localBalitas.find(b => b.id === balitaId);
    return balita ? balita.nama : `Balita ID: ${balitaId}`;
  };

  // Hitung statistik untuk dashboard
  const totalBalitaDenganRiwayat = new Set(localRiwayat.map(r => r.balita_id)).size;
  const totalImunisasiTercatat = localRiwayat.filter(r => r.imunisasi && r.imunisasi.trim() !== '').length;
  const totalPenyakitTercatat = localRiwayat.filter(r => r.riwayat_penyakit && r.riwayat_penyakit.trim() !== '').length;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${
          sidebarOpen ? 'left-[264px]' : 'left-4'
        }`}
        title={sidebarOpen ? "Tutup Sidebar" : "Buka Sidebar"}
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
                <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Clock size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{localRiwayat.length}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Total Riwayat</h3>
                  <p className="text-sm opacity-90 mt-1">Data kesehatan tercatat</p>
                </div>

                <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Heart size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{totalBalitaDenganRiwayat}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Balita Terdaftar</h3>
                  <p className="text-sm opacity-90 mt-1">👶 Anak dengan riwayat</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Syringe size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{totalImunisasiTercatat}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Imunisasi</h3>
                  <p className="text-sm opacity-90 mt-1">💉 Riwayat tercatat</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Stethoscope size={32} className="opacity-80" />
                    <span className="text-3xl font-bold">{totalPenyakitTercatat}</span>
                  </div>
                  <h3 className="text-lg font-semibold">Penyakit</h3>
                  <p className="text-sm opacity-90 mt-1">🏥 Riwayat tercatat</p>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">📋 Informasi Sistem</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm">Riwayat kesehatan lengkap per anak</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">Tracking imunisasi otomatis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Catatan medis terpusat</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Histori penyakit terintegrasi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RIWAYAT KESEHATAN */}
        {menuAktif === "riwayat" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">

            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-400/10 to-orange-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-orange-400/10 to-yellow-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8 pb-6 border-b-2">
                <div>
                  <h2 className="text-4xl font-extrabold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    Riwayat Kesehatan
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Kelola riwayat kesehatan anak • Total: {localRiwayat.length} data
                    <span className="ml-2 text-green-600 font-semibold">Data tersimpan otomatis</span>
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

                  <button
                    onClick={handleClearAllData}
                    className="px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg transition-all duration-300
                    bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                    title="Reset semua data ke awal"
                  >
                    <Trash2 size={18} /> Reset Data
                  </button>
                </div>
              </div>

              {mode === "tambah" && (
                <div className="bg-gradient-to-br from-white to-orange-50/50 rounded-2xl p-8 shadow-xl border border-orange-100 animate-[fadeIn_0.3s_ease-out]">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Stethoscope className="text-orange-600" />
                    Tambah Riwayat Kesehatan
                  </h3>

                  <form onSubmit={handleAdd} className="grid grid-cols-2 gap-6">
                    {errors && Object.keys(errors).length > 0 && (
                      <div className="col-span-2 bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg">
                        <ul className="list-disc list-inside space-y-1">
                          {Object.entries(errors).map(([key, message]) => (
                            <li key={key} className="text-sm">{message}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="col-span-2 group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Heart size={16} className="text-pink-600" />
                        Pilih Anak
                      </label>
                      <select
                        className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-orange-200 focus:border-orange-400 outline-none
                          ${errors?.balita_id ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-orange-300'}`}
                        value={formData.balita_id}
                        onChange={(e) => setFormData({ ...formData, balita_id: e.target.value })}
                      >
                        <option value="">-- Pilih Anak --</option>
                        {localBalitas.map(b => (
                          <option key={b.id} value={b.id}>{b.nama}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-span-2 group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <ClipboardList size={16} className="text-blue-600" />
                        Riwayat Penyakit
                      </label>
                      <textarea
                        className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-orange-200 focus:border-orange-400 outline-none
                          border-gray-200 group-hover:border-orange-300 min-h-[100px]"
                        value={formData.riwayat_penyakit}
                        onChange={(e) => setFormData({ ...formData, riwayat_penyakit: e.target.value })}
                        placeholder="Contoh: Demam, Batuk, Pilek, dll..."
                      />
                    </div>

                    <div className="col-span-2 group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <Syringe size={16} className="text-green-600" />
                        Riwayat Imunisasi
                      </label>
                      <textarea
                        className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-orange-200 focus:border-orange-400 outline-none
                          border-gray-200 group-hover:border-orange-300 min-h-[100px]"
                        value={formData.imunisasi}
                        onChange={(e) => setFormData({ ...formData, imunisasi: e.target.value })}
                        placeholder="Contoh: BCG, Hepatitis B, Polio, DPT, Campak, dll..."
                      />
                    </div>

                    <div className="col-span-2 group">
                      <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                        <FileText size={16} className="text-purple-600" />
                        Catatan Tambahan
                      </label>
                      <textarea
                        className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                          focus:ring-4 focus:ring-orange-200 focus:border-orange-400 outline-none
                          border-gray-200 group-hover:border-orange-300 min-h-[100px]"
                        value={formData.catatan}
                        onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                        placeholder="Catatan medis lainnya..."
                      />
                    </div>

                    <div className="col-span-2">
                      <button
                        type="submit"
                        className="w-full mt-4 bg-gradient-to-r from-orange-600 to-amber-700 hover:from-orange-700 hover:to-amber-800
                          text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        ✓ Simpan Data
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {mode === "tampil" && (
                <div className="animate-[fadeIn_0.3s_ease-out]">
                  <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
                        <tr className="font-semibold">
                          {["No", "Nama Anak", "Riwayat Penyakit", "Imunisasi", "Catatan", "Aksi"].map((h) => (
                            <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="bg-white divide-y divide-gray-100">
                        {localRiwayat.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-16 text-center">
                              <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                  <Stethoscope className="text-gray-400" size={40} />
                                </div>
                                <p className="text-gray-500 font-medium">Tidak ada riwayat kesehatan</p>
                                <p className="text-gray-400 text-sm">Klik "Tambah" untuk menambah data baru</p>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          localRiwayat.map((rk, i) => (
                            <tr key={rk.id} className="hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300">
                              <td className="p-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full font-semibold text-orange-700 text-sm">
                                  {i + 1}
                                </span>
                              </td>

                              <td className="p-4">
                                {editId === rk.id ? (
                                  <select
                                    className="border-2 border-orange-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-orange-200 outline-none"
                                    value={editFormData.balita_id}
                                    onChange={(e) => setEditFormData({ ...editFormData, balita_id: Number(e.target.value) })}
                                  >
                                    {localBalitas.map(b => (
                                      <option key={b.id} value={b.id}>{b.nama}</option>
                                    ))}
                                  </select>
                                ) : (
                                  <span className="font-semibold text-gray-800">{rk.balita?.nama || getBalitaNama(rk.balita_id)}</span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === rk.id ? (
                                  <textarea
                                    className="border-2 border-orange-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-orange-200 outline-none min-h-[60px]"
                                    value={editFormData.riwayat_penyakit}
                                    onChange={(e) => setEditFormData({ ...editFormData, riwayat_penyakit: e.target.value })}
                                  />
                                ) : (
                                  <span className="text-gray-600 text-sm">{rk.riwayat_penyakit || "-"}</span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === rk.id ? (
                                  <textarea
                                    className="border-2 border-orange-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-orange-200 outline-none min-h-[60px]"
                                    value={editFormData.imunisasi}
                                    onChange={(e) => setEditFormData({ ...editFormData, imunisasi: e.target.value })}
                                  />
                                ) : (
                                  <span className="text-gray-600 text-sm">{rk.imunisasi || "-"}</span>
                                )}
                              </td>

                              <td className="p-4">
                                {editId === rk.id ? (
                                  <textarea
                                    className="border-2 border-orange-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-orange-200 outline-none min-h-[60px]"
                                    value={editFormData.catatan}
                                    onChange={(e) => setEditFormData({ ...editFormData, catatan: e.target.value })}
                                  />
                                ) : (
                                  <span className="text-gray-600 text-sm">{rk.catatan || "-"}</span>
                                )}
                              </td>

                              <td className="p-4">
                                <div className="flex gap-2">
                                  {editId === rk.id ? (
                                    <>
                                      <button
                                        onClick={() => handleSave(rk.id)}
                                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Simpan"
                                      >
                                        <Save size={18} />
                                      </button>

                                      <button
                                        onClick={handleCancelEdit}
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
                                        onClick={() => handleEdit(rk)}
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
                                          text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                        title="Edit"
                                      >
                                        <Edit2 size={18} />
                                      </button>

                                      <button
                                        onClick={() => handleDelete(rk.id)}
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

        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}
