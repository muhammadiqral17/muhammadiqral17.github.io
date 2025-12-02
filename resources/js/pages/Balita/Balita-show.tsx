import { ArrowLeft } from "lucide-react";

export default function BalitaShow() {
    const balita = {
        id: 1,
        nama: "Andi",
        umur: 3,
        tinggi: 90,
        berat: 12,
        namaOrtu: "Budi & Sari",
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-lg rounded-xl bg-white p-6 shadow-md">
                <div className="mb-4 flex items-center justify-between border-b pb-3">
                    <h1 className="text-2xl font-bold text-gray-800">Detail Balita</h1>
                    <button
                        onClick={() => history.back()}
                        className="flex items-center gap-2 rounded-lg bg-gray-300 px-3 py-1 text-sm text-gray-800 hover:bg-gray-400"
                    >
                        <ArrowLeft size={16} /> Kembali
                    </button>
                </div>

                <div className="space-y-3 text-gray-700">
                    <p><strong>Nama:</strong> {balita.nama}</p>
                    <p><strong>Umur:</strong> {balita.umur} tahun</p>
                    <p><strong>Tinggi:</strong> {balita.tinggi} cm</p>
                    <p><strong>Berat:</strong> {balita.berat} kg</p>
                    <p><strong>Nama Orang Tua:</strong> {balita.namaOrtu}</p>
                </div>
            </div>
       </div>
);
}
