<?php

namespace App\Http\Controllers;

use App\Models\PendataanStunting;
use App\Models\Balita;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PendataanStuntingController extends Controller
{
    public function index()
     {
        // Ambil data dari session dan kirim ke frontend
        $pendataan_stuntings = session('pendataan_stuntings', []);

        return Inertia::render('PendataanStunting/PendataanStunting-index', [
            'pendataan_stuntings' => $pendataan_stuntings
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'tinggi_badan' => 'required|numeric',
            'berat_badan' => 'required|numeric',
            'status_stunting' => 'required|string',
            'keterangan' => 'nullable|string',
        ]);

        PendataanStunting::create($validated);

        return redirect()->back()->with(
            'success',
            'Data pendataan stunting berhasil ditambahkan!'
        );
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'balita_id' => 'required|exists:balitas,id',
            'tinggi_badan' => 'required|numeric',
            'berat_badan' => 'required|numeric',
            'status_stunting' => 'required|string',
            'keterangan' => 'nullable|string',
        ]);

        $pendataan = PendataanStunting::findOrFail($id);
        $pendataan->update($validated);

        return redirect()->back()->with(
            'success',
            'Data pendataan stunting berhasil diupdate!'
        );
    }

    public function destroy($id)
    {
        $pendataan = PendataanStunting::findOrFail($id);
        $pendataan->delete();

        return redirect()->back()->with(
            'success',
            'Data pendataan stunting berhasil dihapus!'
        );
    }
}
