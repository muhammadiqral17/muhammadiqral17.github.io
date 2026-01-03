<?php

namespace App\Http\Controllers;

use App\Models\Balita;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BalitaController extends Controller
{
    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $balitas = session('balitas', []);

        return Inertia::render('Balita/Balita-index', [
            'balitas' => $balitas
        ]);
    }

    public function create()
    {
        //
    }

    public function store(Request $request)
    {
        // Validasi input
        $validated = $request->validate([
            'nama' => 'required|string',
            'jenis_kelamin' => 'required|in:L,P',
            'tanggal_lahir' => 'required|date',
            'keluarga_id' => 'required|integer',
        ]);

        // Ambil data lama dari session
        $balitas = session('balitas', []);

        // Buat ID baru
        $newId = count($balitas) > 0 ? max(array_column($balitas, 'id')) + 1 : 1;
        $validated['id'] = $newId;

        // Tambahkan data baru
        $balitas[] = $validated;

        // Simpan ke session
        session(['balitas' => $balitas]);

        return back()->with('success', 'Data anak berhasil ditambahkan');
    }

    public function destroy($id)
    {
        // Ambil data dari session
        $balitas = session('balitas', []);

        // Hapus data berdasarkan ID
        $balitas = array_values(array_filter($balitas, fn($b) => $b['id'] != $id));

        // Simpan kembali ke session
        session(['balitas' => $balitas]);

        return back()->with('success', 'Data anak berhasil dihapus');
    }
}
