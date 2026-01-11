<?php

namespace App\Http\Controllers;

use App\Models\ayah;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AyahController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         // Ambil data dari session dan kirim ke frontend
        $ayahs = session('ayahs', []);

        return Inertia::render('Ayah/Ayah-index', [
            'ayahs' => $ayahs
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(ayah $ayah)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ayah $ayah)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ayah $ayah)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ayah $ayah)
    {
        //
    }
}
