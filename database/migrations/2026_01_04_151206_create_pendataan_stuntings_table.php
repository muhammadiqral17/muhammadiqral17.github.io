<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pendataan_stuntings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('balita_id')
                ->constrained('balitas')
                ->onDelete('cascade');

            $table->decimal('tinggi_badan', 5, 2); // cm
            $table->decimal('berat_badan', 5, 2);  // kg
            $table->string('status_stunting');     // Normal / Stunting / Sangat Stunting
            $table->text('keterangan')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pendataan_stuntings');
    }
};
