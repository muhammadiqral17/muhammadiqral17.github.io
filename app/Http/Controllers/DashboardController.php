<?php

namespace App\Http\Controllers;

use App\Models\Balita;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            // Ambil semua data balita
            $balitas = Balita::all();

            // Hitung statistik
            $totalAnak = $balitas->count();
            $lakiLaki = $balitas->where('jenis_kelamin', 'L')->count();
            $perempuan = $balitas->where('jenis_kelamin', 'P')->count();
            $totalKeluarga = $balitas->pluck('keluarga_id')->unique()->count();

            // Log untuk debugging (bisa dilihat di storage/logs/laravel.log)
            Log::info('Dashboard Data:', [
                'totalAnak' => $totalAnak,
                'lakiLaki' => $lakiLaki,
                'perempuan' => $perempuan,
                'totalKeluarga' => $totalKeluarga,
            ]);

            // Kirim data ke frontend
            return Inertia::render('Dashboard/Dashboard-index', [
                'totalAnak' => $totalAnak,
                'lakiLaki' => $lakiLaki,
                'perempuan' => $perempuan,
                'totalKeluarga' => $totalKeluarga,
            ]);

        } catch (\Exception $e) {
            // Log error
            Log::error('Dashboard Error: ' . $e->getMessage());

            // Kirim data kosong jika ada error
            return Inertia::render('Dashboard/Dashboard-index', [
                'totalAnak' => 0,
                'lakiLaki' => 0,
                'perempuan' => 0,
                'totalKeluarga' => 0,
            ]);
        }
    }
}
