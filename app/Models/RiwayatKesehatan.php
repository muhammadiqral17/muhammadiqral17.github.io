<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RiwayatKesehatan extends Model
{
    use HasFactory;

    protected $fillable = [
        'balita_id',
        'riwayat_penyakit',
        'imunisasi',
        'catatan',
    ];

    public function balita()
    {
        return $this->belongsTo(Balita::class);
    }
}
