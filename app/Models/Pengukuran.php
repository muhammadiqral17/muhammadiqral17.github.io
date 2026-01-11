<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pengukuran extends Model
{
    use HasFactory;

    protected $table = 'pengukurans'; // Nama tabel

    protected $fillable = [
        'balita_id',
        'tanggal',
        'berat_badan',
        'tinggi_badan',
    ];

    // Relasi ke balita
    public function balita()
    {
        return $this->belongsTo(Balita::class, 'balita_id');
    }
}
