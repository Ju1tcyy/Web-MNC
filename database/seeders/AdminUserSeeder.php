<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin IGGS',
            'email' => 'admin@iggs.ac.id',
            'password' => Hash::make('password123'),
            'email_verified_at' => now(),
        ]);
    }
}