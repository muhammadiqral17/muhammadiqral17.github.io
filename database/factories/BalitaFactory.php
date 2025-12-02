<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class BalitaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nama' => $this->faker->firstName(),
            'umur' => $this->faker->numberBetween(1, 60),
            'berat_badan' => $this->faker->randomFloat(1, 5, 25),
            'tinggi_badan' => $this->faker->randomFloat(1, 50, 120),
            'nama_ortu' => $this->faker->name(),
        ];
    }
}
