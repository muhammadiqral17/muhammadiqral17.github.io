<?php

namespace App\Http\Controllers;

use App\Models\RiwayatKesehatan;
use App\Models\Balita;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RiwayatKesehatanController extends Controller
{
    public function index()
    {
        $balitas = Balita::all();
        $riwayatKesehatans = RiwayatKesehatan::with('balita')->get();

        return Inertia::render('Riwayat/RiwayatKesehatan-index', [
            'riwayatKesehatans' => $riwayatKesehatans,
            'balitas' => $balitas,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'riwayat_penyakit' => 'nullable|string',
            'imunisasi' => 'nullable|string',
            'catatan' => 'nullable|string',
        ]);

        RiwayatKesehatan::create($validated);

        return redirect()->back()->with('success', 'Data riwayat kesehatan berhasil ditambahkan!');
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'riwayat_penyakit' => 'nullable|string',
            'imunisasi' => 'nullable|string',
            'catatan' => 'nullable|string',
        ]);

        $riwayat = RiwayatKesehatan::findOrFail($id);
        $riwayat->update($validated);

        return redirect()->back()->with('success', 'Data berhasil diupdate!');
    }

    public function destroy($id)
    {
        $riwayat = RiwayatKesehatan::findOrFail($id);
        $riwayat->delete();

        return redirect()->back()->with('success', 'Data berhasil dihapus!');
    }
}
