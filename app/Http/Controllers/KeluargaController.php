<?php

namespace App\Http\Controllers;

use App\Models\Keluarga;
use App\Models\Desa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KeluargaController extends Controller
{

    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $keluargas = session('keluargas', []);

        return Inertia::render('Keluarga/Keluarga-index', [
            'keluargas' => $keluargas
        ]);
    }
    public function create()
    {
        return inertia('Keluarga/Create', [
            'desas' => Desa::with('kecamatan')->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'kk' => 'required|unique:keluargas,kk',
            'alamat' => 'required',
            'desa_id' => 'required|exists:desas,id',
        ]);

        Keluarga::create($request->all());

        return redirect()->route('keluarga.index')
            ->with('success', 'Data keluarga berhasil ditambahkan');
    }

    public function show(Keluarga $keluarga)
    {
        $keluarga->load(['desa.kecamatan', 'ayah', 'ibu', 'balitas']);

        return inertia('Keluarga/Show', [
            'keluarga' => $keluarga
        ]);
    }

    public function edit(Keluarga $keluarga)
    {
        return inertia('Keluarga/Edit', [
            'keluarga' => $keluarga,
            'desas' => Desa::all()
        ]);
    }

    public function update(Request $request, Keluarga $keluarga)
    {
        $request->validate([
            'kk' => 'required|unique:keluargas,kk,' . $keluarga->id,
            'alamat' => 'required',
            'desa_id' => 'required|exists:desas,id',
        ]);

        $keluarga->update($request->all());

        return redirect()->route('keluarga.index')
            ->with('success', 'Data keluarga berhasil diperbarui');
    }

    public function destroy(Keluarga $keluarga)
    {
        $keluarga->delete();

        return redirect()->route('keluarga.index')
            ->with('success', 'Data keluarga berhasil dihapus');
    }
}
