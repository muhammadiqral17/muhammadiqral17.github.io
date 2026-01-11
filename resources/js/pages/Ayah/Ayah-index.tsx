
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
  Phone,
  CreditCard,
  User,
  Briefcase,
  GraduationCap,
  LogOut,
} from "lucide-react";

interface Ayah {
  id: number;
  nama_ayah: string;
  nik: string;
  pekerjaan: string | null;
  pendidikan_terakhir: string | null;
  no_hp: string | null;
  keluarga_id: number | null;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
}

export default function AyahIndex() {
  const dummyAyahs: Ayah[] = [
    {
      id: 1,
      nama_ayah: "Budi Santoso",
      nik: "3201234567890011",
      pekerjaan: "Wiraswasta",
      pendidikan_terakhir: "SMA",
      no_hp: "081234567891",
      keluarga_id: null
    },
    {
      id: 2,
      nama_ayah: "Ahmad Hidayat",
      nik: "3201234567890012",
      pekerjaan: "PNS",
      pendidikan_terakhir: "S1",
      no_hp: "082345678902",
      keluarga_id: null
    },
    {
      id: 3,
      nama_ayah: "Dedi Kurniawan",
      nik: "3201234567890013",
      pekerjaan: "Petani",
      pendidikan_terakhir: "SMP",
      no_hp: "083456789013",
      keluarga_id: null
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
  const loadAyahFromStorage = (): Ayah[] => {
    try {
      const stored = localStorage.getItem('ayah_data');
      if (stored) {
        return JSON.parse(stored);
      }
      return dummyAyahs;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return dummyAyahs;
    }
  };

  const loadNextIdFromStorage = (): number => {
    try {
      const stored = localStorage.getItem('ayah_next_id');
      return stored ? parseInt(stored, 10) : 4;
    } catch (error) {
      return 4;
    }
  };

  const [localAyahs, setLocalAyahs] = useState<Ayah[]>(loadAyahFromStorage());
  const [nextId, setNextId] = useState(loadNextIdFromStorage());
  const [mode, setMode] = useState<"tampil" | "tambah">("tampil");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [menuAktif, setMenuAktif] = useState("ayah");
  const [editId, setEditId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    nama_ayah: '',
    nik: '',
    pekerjaan: '',
    pendidikan_terakhir: '',
    no_hp: '',
  });

  const [editFormData, setEditFormData] = useState({
    nama_ayah: '',
    nik: '',
    pekerjaan: '',
    pendidikan_terakhir: '',
    no_hp: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Save ke localStorage setiap kali localAyahs berubah
  useEffect(() => {
    try {
      localStorage.setItem('ayah_data', JSON.stringify(localAyahs));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [localAyahs]);

  // Save nextId ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ayah_next_id', nextId.toString());
    } catch (error) {
      console.error('Error saving nextId to localStorage:', error);
    }
  }, [nextId]);

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3, color: "from-cyan-500 to-blue-500", route: null },
    { key: "balita", label: "Data Anak", icon: Heart, color: "from-pink-500 to-rose-500", route: "/balitas" },
    { key: "ibu", label: "Data Ibu", icon: Users, color: "from-purple-500 to-pink-500", route: "/ibus" },
    { key: "ayah", label: "Data Ayah", icon: Users, color: "from-blue-500 to-cyan-500", route: "/ayahs" },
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

  const validateNIK = (nik: string): boolean => {
    return /^\d{16}$/.test(nik);
  };

  const validatePhone = (phone: string): boolean => {
    return /^08\d{8,11}$/.test(phone);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    setErrors({});

    const newErrors: Record<string, string> = {};
    if (!formData.nama_ayah.trim()) {
      newErrors.nama_ayah = "Nama ayah harus diisi";
    }
    if (!formData.nik.trim()) {
      newErrors.nik = "NIK harus diisi";
    } else if (!validateNIK(formData.nik)) {
      newErrors.nik = "NIK harus 16 digit angka";
    } else if (localAyahs.some(a => a.nik === formData.nik)) {
      newErrors.nik = "NIK sudah terdaftar";
    }
    if (formData.no_hp && !validatePhone(formData.no_hp)) {
      newErrors.no_hp = "Format nomor HP tidak valid (08xxxxxxxxxx)";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newData: Ayah = {
      id: nextId,
      nama_ayah: formData.nama_ayah.trim(),
      nik: formData.nik.trim(),
      pekerjaan: formData.pekerjaan.trim() || null,
      pendidikan_terakhir: formData.pendidikan_terakhir.trim() || null,
      no_hp: formData.no_hp.trim() || null,
      keluarga_id: null,
    };

    setLocalAyahs([...localAyahs, newData]);
    setNextId(nextId + 1);

    setFormData({
      nama_ayah: '',
      nik: '',
      pekerjaan: '',
      pendidikan_terakhir: '',
      no_hp: '',
    });
    setMode("tampil");
    alert("✅ Data ayah berhasil ditambahkan!");
  };

  const handleEdit = (ayah: Ayah) => {
    setEditId(ayah.id);
    setEditFormData({
      nama_ayah: ayah.nama_ayah,
      nik: ayah.nik,
      pekerjaan: ayah.pekerjaan || '',
      pendidikan_terakhir: ayah.pendidikan_terakhir || '',
      no_hp: ayah.no_hp || '',
    });
  };

  const handleSave = (id: number) => {
    const newErrors: Record<string, string> = {};

    if (!editFormData.nama_ayah.trim()) {
      newErrors.nama_ayah = "Nama ayah harus diisi";
    }
    if (!editFormData.nik.trim()) {
      newErrors.nik = "NIK harus diisi";
    } else if (!validateNIK(editFormData.nik)) {
      newErrors.nik = "NIK harus 16 digit angka";
    } else if (localAyahs.some(a => a.nik === editFormData.nik && a.id !== id)) {
      newErrors.nik = "NIK sudah terdaftar";
    }
    if (editFormData.no_hp && !validatePhone(editFormData.no_hp)) {
      newErrors.no_hp = "Format nomor HP tidak valid";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const updatedAyahs = localAyahs.map(item => {
      if (item.id === id) {
        return {
          ...item,
          nama_ayah: editFormData.nama_ayah.trim(),
          nik: editFormData.nik.trim(),
          pekerjaan: editFormData.pekerjaan.trim() || null,
          pendidikan_terakhir: editFormData.pendidikan_terakhir.trim() || null,
          no_hp: editFormData.no_hp.trim() || null,
        };
      }
      return item;
    });

    setLocalAyahs(updatedAyahs);
    setEditId(null);
    setErrors({});
    alert("✅ Data berhasil diupdate!");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditFormData({
      nama_ayah: '',
      nik: '',
      pekerjaan: '',
      pendidikan_terakhir: '',
      no_hp: '',
    });
    setErrors({});
  };

  const handleDelete = (id: number) => {
    if (confirm("Hapus data ayah ini?")) {
      const updatedAyahs = localAyahs.filter(item => item.id !== id);
      setLocalAyahs(updatedAyahs);
      alert("✅ Data berhasil dihapus!");
    }
  };

  const handleClearAllData = () => {
    if (confirm("Hapus semua data ayah? Tindakan ini tidak dapat dibatalkan!")) {
      localStorage.removeItem('ayah_data');
      localStorage.removeItem('ayah_next_id');
      setLocalAyahs(dummyAyahs);
      setNextId(4);
      alert("✅ Semua data telah dihapus dan direset ke data awal!");
    }
  };

  const pendidikanOptions = ["SD", "SMP", "SMA", "D3", "S1", "S2", "S3"];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50">

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-50 bg-gradient-to-r from-blue-600 to-cyan-600 text-white w-12 h-12 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${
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
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-cyan-400/20 to-sky-400/20 rounded-full blur-3xl"></div>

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

          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-400/10 to-sky-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-8 pb-6 border-b-2">
              <div>
                <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Data Ayah
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Kelola data ayah • Total: {localAyahs.length} data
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
              <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-8 shadow-xl border border-blue-100 animate-[fadeIn_0.3s_ease-out]">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Users className="text-blue-600" />
                  Tambah Data Ayah
                </h3>

                <div className="grid grid-cols-2 gap-6">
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
                      <User size={16} className="text-blue-600" />
                      Nama Ayah <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                        ${errors?.nama_ayah ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                      value={formData.nama_ayah}
                      onChange={(e) => setFormData({ ...formData, nama_ayah: e.target.value })}
                      placeholder="Masukkan nama lengkap ayah"
                    />
                  </div>

                  <div className="col-span-2 group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <CreditCard size={16} className="text-cyan-600" />
                      NIK (Nomor Induk Kependudukan) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                        ${errors?.nik ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                      value={formData.nik}
                      onChange={(e) => setFormData({ ...formData, nik: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                      placeholder="16 digit angka"
                      maxLength={16}
                    />
                    <p className="text-xs text-gray-500 mt-1">Format: 16 digit angka</p>
                  </div>

                  <div className="group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <Briefcase size={16} className="text-orange-600" />
                      Pekerjaan (Opsional)
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                        border-gray-200 group-hover:border-blue-300"
                      value={formData.pekerjaan}
                      onChange={(e) => setFormData({ ...formData, pekerjaan: e.target.value })}
                      placeholder="Contoh: Wiraswasta, PNS, Petani"
                    />
                  </div>

                  <div className="group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <GraduationCap size={16} className="text-indigo-600" />
                      Pendidikan Terakhir (Opsional)
                    </label>
                    <select
                      className="w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                        border-gray-200 group-hover:border-blue-300"
                      value={formData.pendidikan_terakhir}
                      onChange={(e) => setFormData({ ...formData, pendidikan_terakhir: e.target.value })}
                    >
                      <option value="">-- Pilih Pendidikan --</option>
                      {pendidikanOptions.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2 group">
                    <label className="font-semibold text-gray-700 mb-2 block text-sm flex items-center gap-2">
                      <Phone size={16} className="text-green-600" />
                      Nomor HP (Opsional)
                    </label>
                    <input
                      type="text"
                      className={`w-full p-3 border-2 rounded-xl shadow-sm transition-all duration-300
                        focus:ring-4 focus:ring-blue-200 focus:border-blue-400 outline-none
                        ${errors?.no_hp ? 'border-red-400 bg-red-50' : 'border-gray-200 group-hover:border-blue-300'}`}
                      value={formData.no_hp}
                      onChange={(e) => setFormData({ ...formData, no_hp: e.target.value.replace(/\D/g, '').slice(0, 13) })}
                      placeholder="08xxxxxxxxxx"
                      maxLength={13}
                    />
                    <p className="text-xs text-gray-500 mt-1">Format: 08xxxxxxxxxx (10-13 digit)</p>
                  </div>

                  <div className="col-span-2">
                    <button
                      onClick={handleAdd}
                      className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-700 hover:from-blue-700 hover:to-cyan-800
                        text-white px-6 py-4 rounded-xl font-bold shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      Simpan Data
                    </button>
                  </div>
                </div>
              </div>
            )}

            {mode === "tampil" && (
              <div className="animate-[fadeIn_0.3s_ease-out]">
                <div className="overflow-x-auto rounded-2xl shadow-xl border border-gray-100">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                      <tr className="font-semibold">
                        {["No", "Nama Ayah", "NIK", "Pekerjaan", "Pendidikan", "Nomor HP", "Aksi"].map((h) => (
                          <th key={h} className="p-4 text-left text-sm uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-100">
                      {localAyahs.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-16 text-center">
                            <div className="flex flex-col items-center gap-4">
                              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                <Users className="text-gray-400" size={40} />
                              </div>
                              <p className="text-gray-500 font-medium">Tidak ada data ayah</p>
                              <p className="text-gray-400 text-sm">Klik "Tambah" untuk menambah data baru</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        localAyahs.map((ayah, i) => (
                          <tr key={ayah.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all duration-300">
                            <td className="p-4">
                              <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full font-semibold text-blue-700 text-sm">
                                {i + 1}
                              </span>
                            </td>

                            <td className="p-4">
                              {editId === ayah.id ? (
                                <input
                                  type="text"
                                  className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                  value={editFormData.nama_ayah}
                                  onChange={(e) => setEditFormData({ ...editFormData, nama_ayah: e.target.value })}
                                />
                              ) : (
                                <span className="font-semibold text-gray-800">{ayah.nama_ayah}</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === ayah.id ? (
                                <input
                                  type="text"
                                  className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                  value={editFormData.nik}
                                  onChange={(e) => setEditFormData({ ...editFormData, nik: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                                  maxLength={16}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm font-mono">{ayah.nik}</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === ayah.id ? (
                                <input
                                  type="text"
                                  className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                  value={editFormData.pekerjaan}
                                  onChange={(e) => setEditFormData({ ...editFormData, pekerjaan: e.target.value })}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm">{ayah.pekerjaan || "-"}</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === ayah.id ? (
                                <select
                                  className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                  value={editFormData.pendidikan_terakhir}
                                  onChange={(e) => setEditFormData({ ...editFormData, pendidikan_terakhir: e.target.value })}
                                >
                                  <option value="">-- Pilih --</option>
                                  {pendidikanOptions.map(p => (
                                    <option key={p} value={p}>{p}</option>
                                  ))}
                                </select>
                              ) : (
                                <span className="text-gray-600 text-sm">{ayah.pendidikan_terakhir || "-"}</span>
                              )}
                            </td>

                            <td className="p-4">
                              {editId === ayah.id ? (
                                <input
                                  type="text"
                                  className="border-2 border-blue-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-200 outline-none"
                                  value={editFormData.no_hp}
                                  onChange={(e) => setEditFormData({ ...editFormData, no_hp: e.target.value.replace(/\D/g, '').slice(0, 13) })}
                                  maxLength={13}
                                />
                              ) : (
                                <span className="text-gray-600 text-sm">{ayah.no_hp || "-"}</span>
                              )}
                            </td>

                            <td className="p-4">
                              <div className="flex gap-2">
                                {editId === ayah.id ? (
                                  <>
                                    <button
                                      onClick={() => handleSave(ayah.id)}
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
                                      onClick={() => handleEdit(ayah)}
                                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
                                        text-white p-2.5 rounded-lg shadow-lg transition-all transform hover:scale-110"
                                      title="Edit"
                                    >
                                      <Edit2 size={18} />
                                    </button>

                                    <button
                                      onClick={() => handleDelete(ayah.id)}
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
