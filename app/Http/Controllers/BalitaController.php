<?php

namespace App\Http\Controllers;

use App\Models\Balita;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BalitaController extends Controller
{
    public function index()
    {
        return Inertia::render('Balita/Balita-index');
    }

    public function create()
    {
        //
    }

    public function store(Request $request)
    {
        //
    }
}
