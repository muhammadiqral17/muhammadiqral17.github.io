<?php

namespace App\Http\Controllers;

use App\Models\ibu;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IbuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $ibus = session('ibus', []);

        return Inertia::render('Ibu/Ibu-index', [
            'ibus' => $ibus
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
    public function show(ibu $ibu)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ibu $ibu)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ibu $ibu)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ibu $ibu)
    {
        //
    }
}
