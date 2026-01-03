<?php

namespace App\Http\Controllers;

use App\Models\StatusGizi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StatusGiziController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('StatusGizi/StatusGizi-index');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Tidak diperlukan karena menggunakan modal/inline form
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_status' => 'required|string|max:255',
            'kategori' => 'required|string|in:Tinggi,Sedang,Normal,Rendah',
            'keterangan' => 'nullable|string',
        ], [
            'nama_status.required' => 'Nama status harus diisi',
            'nama_status.max' => 'Nama status maksimal 255 karakter',
            'kategori.required' => 'Kategori harus diisi',
            'kategori.in' => 'Kategori tidak valid',
        ]);

        StatusGizi::create($validated);

        return redirect()->back()->with('success', 'Data status gizi berhasil ditambahkan!');
    }

    /**
     * Display the specified resource.
     */
    public function show(StatusGizi $statusGizi)
    {
        // Tidak diperlukan untuk saat ini
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(StatusGizi $statusGizi)
    {
        // Tidak diperlukan karena edit inline di tabel
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, StatusGizi $statusGizi)
    {
        $validated = $request->validate([
            'nama_status' => 'required|string|max:255',
            'kategori' => 'required|string|in:Tinggi,Sedang,Normal,Rendah',
            'keterangan' => 'nullable|string',
        ], [
            'nama_status.required' => 'Nama status harus diisi',
            'nama_status.max' => 'Nama status maksimal 255 karakter',
            'kategori.required' => 'Kategori harus diisi',
            'kategori.in' => 'Kategori tidak valid',
        ]);

        $statusGizi->update($validated);

        return redirect()->back()->with('success', 'Data status gizi berhasil diupdate!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(StatusGizi $statusGizi)
    {
        $statusGizi->delete();

        return redirect()->back()->with('success', 'Data status gizi berhasil dihapus!');
    }
}
