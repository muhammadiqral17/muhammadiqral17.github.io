<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('riwayat_kesehatans', function (Blueprint $table) {
    $table->id();
    $table->foreignId('balita_id')->constrained('balitas')->onDelete('cascade');
    $table->string('riwayat_penyakit')->nullable();
    $table->string('imunisasi')->nullable();
    $table->text('catatan')->nullable();
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('riwayat_kesehatans');
    }
};
