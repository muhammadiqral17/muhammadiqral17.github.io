<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Balita extends Model
{
    use HasFactory;

    // Nama tabel (opsional kalau sudah sesuai penamaan Laravel)
    protected $table = 'balitas';

    // Kolom yang dapat diisi
    protected $fillable = [
        'nama',
        'jenis_kelamin',
        'tanggal_lahir',
        'berat_badan',
        'tinggi_badan',
        'nama_ortu',
        'keluarga_id',
    ];

    // Relasi ke tabel keluarga
    public function keluarga()
    {
        //
    }

    // Contoh accessor untuk menghitung umur balita otomatis
    public function getUmurAttribute()
    {
        return \Carbon\Carbon::parse($this->tanggal_lahir)->age;
}
}
