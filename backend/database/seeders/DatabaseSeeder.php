<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Check if admin exists to avoid duplicates
        if (!User::where('email', 'admin@b2b.com')->exists()) {
            User::create([
                'first' => 'Super',
                'last' => 'Admin',
                'email' => 'admin@b2b.com',
                'password' => Hash::make('password'),
                'role' => 'admin',
            ]);
        }
    }
}
