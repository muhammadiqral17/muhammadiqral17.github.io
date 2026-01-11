<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pengukurans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('balita_id')->constrained('balitas')->onDelete('cascade');
            $table->date('tanggal');
            $table->decimal('berat_badan', 5, 2); // misal kg
            $table->decimal('tinggi_badan', 5, 2); // misal cm
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pengukurans');
    }
};
