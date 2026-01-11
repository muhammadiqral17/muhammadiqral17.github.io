<?php

namespace App\Http\Controllers;

use App\Models\rekap;
use Illuminate\Http\Request;
use inertia\Inertia;

class RekapController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Ambil data dari session dan kirim ke frontend
        $rekaps = session('rekaps', []);

        return Inertia::render('Rekap/Rekap-index', [
            'rekaps' => $rekaps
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
    public function show(rekap $rekap)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(rekap $rekap)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, rekap $rekap)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(rekap $rekap)
    {
        //
    }
}
