<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Petugaskesehatan extends Model
{
    protected $table = 'petugaskesehatans';

    protected $fillable = [
        'nama_petugas',
        'spesialis',
        'nomor_telpon',
    ];

}
