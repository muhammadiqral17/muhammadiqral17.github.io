<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Posyandu extends Model
{

     protected $table = 'posyandus';

    protected $fillable = [
        'nama',
        'alamat',
        'nomor_kontak',
        'kasus_stunting',
        'tahun'
    ];
}
