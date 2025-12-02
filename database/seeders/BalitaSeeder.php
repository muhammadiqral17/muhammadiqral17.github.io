<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Balita extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama',
        'umur',
        'berat_badan',
        'tinggi_badan',
        'nama_ortu',
];
}