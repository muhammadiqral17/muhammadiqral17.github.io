<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\BalitaController;
use App\Http\Controllers\StatusGiziController;
use App\Http\Controllers\RiwayatKesehatanController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AyahController;
use App\Http\Controllers\DesaController;
use App\Http\Controllers\IbuController;
use App\Http\Controllers\PendataanStuntingController;
use App\Http\Controllers\PosyanduController;
use App\Http\Controllers\RekapController;
use App\Http\Controllers\PetugaskesehatanController;
use App\Http\Controllers\PengukuranController;
use App\Http\Controllers\KeluargaController;
use Inertia\Inertia;

// Route Homepage
Route::get('/homepage', function () {
    return Inertia::render('Homepage/Homepage');
})->name('homepage');

// Route Dashboard
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

// Route Balita
Route::resource('balitas', BalitaController::class);

// Route Status Gizi
Route::resource('status_gizis', StatusGiziController::class);

// Route Riwayat Kesehatan (DITAMBAHKAN)
Route::resource('riwayat_kesehatans', RiwayatKesehatanController::class);

// Route Desas
Route::resource('desas', DesaController::class);

// Route Rekaps
Route::resource('rekaps', RekapController::class);

// Route Posyandu
Route::resource('posyandus', PosyanduController::class);

// Route Petugas Kesehatan
Route::resource('petugaskesehatans', PetugaskesehatanController::class);

// Route Pengukuran
Route::resource('pengukurans', PengukuranController::class);

// Route Ibu
Route::resource('ibus', IbuController::class);

// Route Ayah
Route::resource('ayahs', AyahController::class);

// Route Pendataan Stunting
Route::resource('pendataan_stuntings', PendataanStuntingController::class);

// Route Keluarga
Route::resource('keluargas', KeluargaController::class);

Route::get('/', function () {
    return redirect('/login');
});

Route::get('/login', function () {
    return view('auth.login');  // ← Ubah jadi 'auth.login'
});

Route::get('/register', function () {
    return view('auth.register');  // ← Ubah jadi 'auth.register'
});
