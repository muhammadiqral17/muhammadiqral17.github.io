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
  Building2,
  AlertTriangle,
  Scale,
  Ruler,
  ClipboardCheck,
  LogOut,
  User,
  UserRound,
  User2,
} from "lucide-react";

interface Balita {
  id: number;
  nama: string;
}

interface PendataanStunting {
  id: number;
  balita_id: number;
  tinggi_badan: number | string;
  berat_badan: number | string;
  status_stunting: string;
  keterangan: string | null;
  balita?: Balita;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

interface Props {
  pendataanStuntings?: PendataanStunting[];
  balitas?: Balita[];
}

export default function PendataanStuntingIndex({ pendataanStuntings = [], balitas = [] }: Props) {
  // State untuk user yang sedang login
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  // DATA DUMMY
  const dummyBalitas: Balita[] = [
    { id: 1, nama: "Ahmad Fauzi" },
    { id: 2, nama: "Siti Aminah" },
    { id: 3, nama: "Budi Santoso" },
    { id: 4, nama: "Dewi Lestari" },
    { id: 5, nama: "Rina Kartika" },
  ];

  const dummyPendataan: PendataanStunting[] = [
    {
      id: 1,
      balita_id: 1,
      tinggi_badan: 85.0,
      berat_badan: 12.5,
      status_stunting: "Normal",
      keterangan: "Pertumbuhan sesuai usia",
      balita: { id: 1, nama: "Ahmad Fauzi" }
    },
    {
      id: 2,
      balita_id: 2,
      tinggi_badan: 75.0,
      berat_badan: 9.8,
      status_stunting: "Stunting",
      keterangan: "Perlu perhatian khusus dan pemantauan rutin",
      balita: { id: 2, nama: "Siti Aminah" }
    },
  ];

  const statusOptions = ["Normal", "Stunting", "Sangat Stunting"];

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

  // Load data dari storage dengan key unik
  const loadPendataanFromStorage = (): PendataanStunting[] => {
    try {
      const stored = sessionStorage.getItem('pendataan_stunting_data');
      if (stored) {
        return JSON.parse(stored);
      }
      return pendataanStuntings.length > 0 ? pendataanStuntings : dummyPendataan;
    } catch (error) {
      console.error('Error loading from sessionStorage:', error);
      return dummyPendataan;
    }
  };

  const loadNextIdFromStorage = (): number => {
    try {
      const stored = sessionStorage.getItem('pendataan_stunting_next_id');
      return stored ? parseInt(stored, 10) : 1000;
    } catch (error) {
      return 1000;
    }
  };

  // State untuk data lokal
  const [localBalitas] = useState<Balita[]>(balitas.length > 0 ? balitas : dummyBalitas);
  const [localPendataan, setLocalPendataan] = useState<PendataanStunting[]>(loadPendataanFromStorage());
  const [nextId, setNextId] = useState(loadNextIdFromStorage());

  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState("stunting");
  const [editId, setEditId] = useState<number | null>(null);

  // Form data
  const [formData, setFormData] = useState({
    balita_id: '',
    tinggi_badan: '',
    berat_badan: '',
    status_stunting: '',
    keterangan: '',
  });

  // Edit form data
  const [editFormData, setEditFormData] = useState({
    balita_id: 0,
    tinggi_badan: '',
    berat_badan: '',
    status_stunting: '',
    keterangan: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Save ke sessionStorage setiap kali localPendataan berubah
  useEffect(() => {
    try {
      sessionStorage.setItem('pendataan_stunting_data', JSON.stringify(localPendataan));
    } catch (error) {
      console.error('Error saving to sessionStorage:', error);
    }
  }, [localPendataan]);

  // Save nextId ke sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('pendataan_stunting_next_id', nextId.toString());
    } catch (error) {
      console.error('Error saving nextId to sessionStorage:', error);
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
    setMenuAktif(key);
    if (route) {
      router.visit(route);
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
    if (!formData.tinggi_badan) {
      newErrors.tinggi_badan = "Tinggi badan harus diisi";
    }
    if (!formData.berat_badan) {
      newErrors.berat_badan = "Berat badan harus diisi";
    }
    if (!formData.status_stunting) {
      newErrors.status_stunting = "Status stunting harus dipilih";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Tambah data baru
    const balitaSelected = localBalitas.find(b => b.id === Number(formData.balita_id));
    const newData: PendataanStunting = {
      id: nextId,
      balita_id: Number(formData.balita_id),
      tinggi_badan: parseFloat(formData.tinggi_badan),
      berat_badan: parseFloat(formData.berat_badan),
      status_stunting: formData.status_stunting,
      keterangan: formData.keterangan || null,
      balita: balitaSelected,
    };

    setLocalPendataan([...localPendataan, newData]);
    setNextId(nextId + 1);

    // Reset form
    setFormData({
      balita_id: '',
      tinggi_badan: '',
      berat_badan: '',
      status_stunting: '',
      keterangan: '',
    });
    setMode("tampil");
    alert("✅ Data pendataan stunting berhasil ditambahkan!");
  };

  const handleEdit = (p: PendataanStunting) => {
    setEditId(p.id);
    setEditFormData({
      balita_id: p.balita_id,
      tinggi_badan: p.tinggi_badan.toString(),
      berat_badan: p.berat_badan.toString(),
      status_stunting: p.status_stunting,
      keterangan: p.keterangan || '',
    });
  };

  const handleSave = (id: number) => {
    const updatedPendataan = localPendataan.map(item => {
      if (item.id === id) {
        const balitaSelected = localBalitas.find(b => b.id === editFormData.balita_id);
        return {
          ...item,
          balita_id: editFormData.balita_id,
          tinggi_badan: parseFloat(editFormData.tinggi_badan),
          berat_badan: parseFloat(editFormData.berat_badan),
          status_stunting: editFormData.status_stunting,
          keterangan: editFormData.keterangan || null,
          balita: balitaSelected,
        };
      }
      return item;
    });

    setLocalPendataan(updatedPendataan);
    setEditId(null);
    alert("✅ Data berhasil diupdate!");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditFormData({
      balita_id: 0,
      tinggi_badan: '',
      berat_badan: '',
      status_stunting: '',
      keterangan: '',
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Hapus data pendataan stunting ini?")) {
      const updatedPendataan = localPendataan.filter(item => item.id !== id);
      setLocalPendataan(updatedPendataan);
      alert("✅ Data berhasil dihapus!");
    }
  };

  const handleClearAllData = () => {
    if (confirm("Hapus semua data pendataan stunting? Tindakan ini tidak dapat dibatalkan!")) {
      sessionStorage.removeItem('pendataan_stunting_data');
      sessionStorage.removeItem('pendataan_stunting_next_id');
      setLocalPendataan(dummyPendataan);
      setNextId(1000);
      alert("✅ Semua data telah dihapus dan direset ke data awal!");
    }
  };

  const getBalitaNama = (balitaId: number) => {
    const balita = localBalitas.find(b => b.id === balitaId);
    return balita ? balita.nama : `Balita ID: ${balitaId}`;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { bg: string; text: string; icon: React.ReactNode}> = {
      "Normal": {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: <ClipboardCheck size={14} />
      },
      "Stunting": {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        icon: <AlertTriangle size={14} />
      },
      "Sangat Stunting": {
        bg: "bg-red-100",
        text: "text-red-700",
        icon: <AlertTriangle size={14} />
      }
    };

    const config = statusConfig[status] || statusConfig["Normal"];

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${
          sidebarOpen ? 'left-[264px]' : 'left-4'
        }`}
      >
        {sidebarOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M17 18L11 12L17 6" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <path d="M11 18L5 12L11 6" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7 6L13 12L7 18" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <path d="M13 6L19 12L13 18" stroke="white" strokeWidth="3" strokeLinecap="round"/>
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

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">

          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-red-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-400/10 to-red-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-8 pb-6 border-b-2">
              <div>
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                  Pendataan Stunting
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Kelola data pendataan stunting anak • Total: {localPendataan.length} data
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
              <div className="bg-gradient-to-br from-white to-red-50/30 rounded-2xl p-8 shadow-xl border border-red-100 animate-[fadeIn_0.3s_ease-out]">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <BookOpen className="text-red-600" />
                  Tambah Data Pendataan Stunting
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
                        focus:ring-4 focus:ring-red-200 focus:border-red-400 outline-none text-gray-800
                        ${errors?.balita_id ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-red-300'}`}
                      value={formData.balita_id}
                      onChange={(e) => setFormData({ ...formData, balita_id: e.target.value })}
                    >
                      <option value="" className="text-gray-800">-- Pilih Anak --</option>
                      {localBalitas.map(b => (
                        <option key={b.id} value={b.id} className="text-gray-800">{b.nama}</option>
                      ))}
                    </select>
                  </div>

                  <div className="group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <Ruler size={16} className="text-purple-600" />
                      Tinggi Badan (cm)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-red-200 focus:border-red-400 outline-none text-gray-800
                        ${errors?.tinggi_badan ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-red-300'}`}
                      value={formData.tinggi_badan}
                      onChange={(e) => setFormData({ ...formData, tinggi_badan: e.target.value })}
                      placeholder="Contoh: 85.0"
                    />
                  </div>

                  <div className="group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <Scale size={16} className="text-green-600" />
                      Berat Badan (kg)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-red-200 focus:border-red-400 outline-none text-gray-800
                        ${errors?.berat_badan ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-red-300'}`}
                      value={formData.berat_badan}
                      onChange={(e) => setFormData({ ...formData, berat_badan: e.target.value })}
                      placeholder="Contoh: 12.5"
                    />
                  </div>

                  <div className="col-span-2 group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <AlertTriangle size={16} className="text-orange-600" />
                      Status Stunting
                    </label>
                    <select
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-red-200 focus:border-red-400 outline-none text-gray-800
                        ${errors?.status_stunting ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-red-300'}`}
                      value={formData.status_stunting}
                      onChange={(e) => setFormData({ ...formData, status_stunting: e.target.value })}
                    >
                      <option value="" className="text-gray-800">-- Pilih Status --</option>
                      {statusOptions.map(status => (
                        <option key={status} value={status} className="text-gray-800">{status}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2 group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <FileText size={16} className="text-blue-600" />
                      Keterangan
                    </label>
                    <textarea
                      className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-red-200 focus:border-red-400 outline-none text-gray-800
                        border-gray-200 group-hover:border-red-300 min-h-[100px]"
                      value={formData.keterangan}
                      onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                      placeholder="Catatan tambahan..."
                    />
                  </div>

                  <div className="col-span-2">
                    <button
                      type="submit"
                      className="w-full mt-4 bg-gradient-to-r from-red-600 to-pink-700 hover:from-red-700 hover:to-pink-800
                        text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                     Simpan Data
                    </button>
                  </div>
                </form>
              </div>
            )}

            {mode === "tampil" && (
              <div className="animate-[fadeIn_0.3s_ease-out]">
                <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
                      <tr className="font-semibold">
                        {["No", "Nama Anak", "Tinggi (cm)", "Berat (kg)", "Status", "Keterangan", "Aksi"].map((h) => (
                          <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-100">
                      {localPendataan.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-16 text-center">
                            <div className="flex flex-col items-center gap-4">
                              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                <BookOpen className="text-gray-400" size={40} />
                              </div>
                              <p className="text-gray-500 font-medium">Tidak ada data pendataan stunting</p>
                              <p className="text-gray-400 text-sm">Klik "Tambah" untuk menambah data baru</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        localPendataan.map((p, i) => (
                          <tr key={p.id} className="hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 transition-all duration-300">
                            <td className="p-4">
                              <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-red-100 to-pink-100 rounded-full font-semibold text-red-700 text-sm">
                                {i + 1}
                              </span>
                            </td>

                            <td className="p-4">
                              {editId === p.id ? (
                                <select
                                  className="border-2 border-red-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-red-200 outline-none text-gray-800"
                                  value={editFormData.balita_id}
                                  onChange={(e) => setEditFormData({ ...editFormData, balita_id: Number(e.target.value) })}
                                >
                                  {localBalitas.map(b => (
                                    <option key={b.id} value={b.id} className="text-gray-800">{b.nama}</option>
                                  ))}
                                </select>
                              ) : (
                                <span className="font-semibold text-gray-800">{p.balita?.nama || getBalitaNama(p.balita_id)}</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === p.id ? (
                                <input
                                  type="number"
                                  step="0.01"
                                  className="border-2 border-red-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-red-200 outline-none text-gray-800"
                                  value={editFormData.tinggi_badan}
                                  onChange={(e) => setEditFormData({ ...editFormData, tinggi_badan: e.target.value })}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm font-medium">{p.tinggi_badan} cm</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === p.id ? (
                                <input
                                  type="number"
                                  step="0.01"
                                  className="border-2 border-red-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-red-200 outline-none text-gray-800"
                                  value={editFormData.berat_badan}
                                  onChange={(e) => setEditFormData({ ...editFormData, berat_badan: e.target.value })}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm font-medium">{p.berat_badan} kg</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === p.id ? (
                                <select
                                  className="border-2 border-red-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-red-200 outline-none text-gray-800"
                                  value={editFormData.status_stunting}
                                  onChange={(e) => setEditFormData({ ...editFormData, status_stunting: e.target.value })}
                                >
                                  {statusOptions.map(status => (
                                    <option key={status} value={status} className="text-gray-800">{status}</option>
                                  ))}
                                </select>
                              ) : (
                                getStatusBadge(p.status_stunting)
                              )}
                            </td>

                            <td className="p-4">
                              {editId === p.id ? (
                                <textarea
                                  className="border-2 border-red-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-red-200 outline-none text-gray-800 min-h-[60px]"
                                  value={editFormData.keterangan}
                                  onChange={(e) => setEditFormData({ ...editFormData, keterangan: e.target.value })}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm">{p.keterangan || "-"}</span>
                              )}
                            </td>

                            <td className="p-4">
                              <div className="flex gap-2">
                                {editId === p.id ? (
                                  <>
                                    <button
                                      onClick={() => handleSave(p.id)}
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
                                      onClick={() => handleEdit(p)}
                                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
                                        text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                      title="Edit"
                                    >
                                      <Edit2 size={18} />
                                    </button>

                                    <button
                                      onClick={() => handleDelete(p.id)}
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
