<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rekap extends Model
{
    protected $table = 'rekaps';

    // Kolom yang dapat diisi
    protected $fillable = [
        'jumlah_balita',
        'nama_posyandu',
        'tahun',
        'kategori',
    ];
}
