<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Desa extends Model
{
    protected $table = 'desas';

    // Kolom yang dapat diisi
    protected $fillable = [
        'nama_posyandu',
        'alamat_posyandu',
        'kontak',
    ];
}
