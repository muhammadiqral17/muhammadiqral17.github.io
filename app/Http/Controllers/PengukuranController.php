<?php

namespace App\Http\Controllers;

use App\Models\Pengukuran;
use App\Models\Balita;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PengukuranController extends Controller
{
    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $pengukurans = session('pengukurans', []);

        return Inertia::render('Pengukuran/Pengukuran-index', [
            'pengukurans' => $pengukurans
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'tanggal' => 'required|date',
            'berat_badan' => 'required|numeric',
            'tinggi_badan' => 'required|numeric',
        ]);

        Pengukuran::create($validated);

        return redirect()->back()->with('success', 'Data pengukuran berhasil ditambahkan!');
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'tanggal' => 'required|date',
            'berat_badan' => 'required|numeric',
            'tinggi_badan' => 'required|numeric',
        ]);

        $pengukuran = Pengukuran::findOrFail($id);
        $pengukuran->update($validated);

        return redirect()->back()->with('success', 'Data pengukuran berhasil diupdate!');
    }

    public function destroy($id)
    {
        $pengukuran = Pengukuran::findOrFail($id);
        $pengukuran->delete();

        return redirect()->back()->with('success', 'Data pengukuran berhasil dihapus!');
    }
}
