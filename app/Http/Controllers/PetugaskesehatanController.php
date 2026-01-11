<?php

/**
 * Display a listing of the resource.
 */

namespace App\Http\Controllers;

use App\Models\Petugaskesehatan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PetugaskesehatanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $petugaskesehatans = session('petugaskesehatans', []);

        return Inertia::render('Petugaskesehatan/Petugaskesehatan-index', [
            'petugaskesehatans' => $petugaskesehatans
        ]);
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('petugaskesehatans.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nama_petugas' => 'required|string|max:255',
            'spesialis' => 'nullable|string|max:255',
            'nomor_telpon' => 'nullable|string|max:20',
        ]);

        Petugaskesehatan::create($request->only(['nama_petugas', 'spesialis', 'nomor_telpon']));

        return redirect()->route('petugaskesehatans.index')->with('success', 'Petugas kesehatan berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Petugaskesehatan $petugaskesehatan)
    {
        return view('petugaskesehatans.show', compact('petugaskesehatan'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Petugaskesehatan $petugaskesehatan)
    {
        return view('petugaskesehatans.edit', compact('petugaskesehatan'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Petugaskesehatan $petugaskesehatan)
    {
        $request->validate([
            'nama_petugas' => 'required|string|max:255',
            'spesialis' => 'nullable|string|max:255',
            'nomor_telpon' => 'nullable|string|max:20',
        ]);

        $petugaskesehatan->update($request->only(['nama_petugas', 'spesialis', 'nomor_telpon']));

        return redirect()->route('petugaskesehatans.index')->with('success', 'Petugas kesehatan berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Petugaskesehatan $petugaskesehatan)
    {
        $petugaskesehatan->delete();

        return redirect()->route('petugaskesehatans.index')->with('success', 'Petugas kesehatan berhasil dihapus.');
    }
}
