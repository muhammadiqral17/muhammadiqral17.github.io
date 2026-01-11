<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ibu extends Model
{
    protected $table = 'ibus';

    // Kolom yang dapat diisi
    protected $fillable = [
        'nama_ibu',
        'nik',
        'no_hp',
    ];
}
