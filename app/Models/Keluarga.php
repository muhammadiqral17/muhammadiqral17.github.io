<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Keluarga extends Model
{
    use HasFactory;

    protected $fillable = [
        'kk',
        'alamat',
        'desa_id',
    ];

    // 🔗 Relasi
    public function desa()
    {
        return $this->belongsTo(Desa::class);
    }

    public function ibu()
    {
        return $this->hasOne(Ibu::class);
    }

    public function ayah()
    {
        return $this->hasOne(Ayah::class);
    }

    public function balitas()
    {
        return $this->hasMany(Balita::class);
    }
}
