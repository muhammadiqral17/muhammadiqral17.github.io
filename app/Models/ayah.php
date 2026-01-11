<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ayah extends Model
{
    protected $table = 'ayahs';

    // Kolom yang dapat diisi
    protected $fillable = [
        'nama_ayah',
        'nik',
        'pekerjaan',
        'pendidikan_terakhir',
        'no_hp',
        'keluarga_id',
    ];
}
