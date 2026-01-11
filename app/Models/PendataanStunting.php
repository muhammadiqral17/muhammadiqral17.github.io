<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PendataanStunting extends Model
{
    use HasFactory;

    protected $table = 'pendataan_stuntings';

    protected $fillable = [
        'balita_id',
        'tinggi_badan',
        'berat_badan',
        'status_stunting',
        'keterangan',
    ];

    public function balita()
    {
        return $this->belongsTo(Balita::class);
    }
}
