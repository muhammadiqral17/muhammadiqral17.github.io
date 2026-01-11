<?php

namespace App\Http\Controllers;

use App\Models\Posyandu;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PosyanduController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $posyandus = session('posyandus', []);

        return Inertia::render('Posyandu/posyandu-index', [
            'posyandus' => $posyandus
        ]);
    }


    /**
     * Menampilkan form untuk membuat posyandu baru.
     * (Versi Blade – opsional)
     */
    public function create()
    {
        return view('posyandus.create');
    }

    /**
     * Menyimpan posyandu baru ke database.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:253',
            'alamat' => 'required|string|max:253',
            'nomor_kontak' => 'nullable|string|max:15',
        ]);

        Posyandu::create($request->only(['nama', 'alamat', 'nomor_kontak']));

        return redirect()
            ->route('posyandus.index')
            ->with('success', 'Posyandu berhasil ditambahkan.');
    }

    /**
     * Menampilkan detail posyandu tertentu.
     */
    public function show(Posyandu $posyandu)
    {
        return view('posyandus.show', compact('posyandu'));
    }

    /**
     * Menampilkan form untuk mengedit posyandu.
     */
    public function edit(Posyandu $posyandu)
    {
        return view('posyandus.edit', compact('posyandu'));
    }

    /**
     * Memperbarui posyandu di database.
     */
    public function update(Request $request, Posyandu $posyandu)
    {
        $request->validate([
            'kasus_stunting' => 'required|string|max:255',
            'tahun' => 'required|string|max:255',
        ]);

        $posyandu->update($request->only(['kasus_stunting', 'tahun']));

        return redirect()
            ->route('posyandus.index')
            ->with('success', 'Posyandu berhasil diperbarui.');
    }

    /**
     * Menghapus posyandu dari database.
     */
    public function destroy(Posyandu $posyandu)
    {
        $posyandu->delete();

        return redirect()
            ->route('posyandus.index')
            ->with('success', 'Posyandu berhasil dihapus.');
    }
}
