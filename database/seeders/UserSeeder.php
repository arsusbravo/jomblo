<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Define an array of the users you want to create
        $users = [
            [
                'email' => 'info@arsus.nl',
                'name' => 'Ario',
                'password' => Hash::make('arsus@29'),
            ],
            [
                'email' => 'ibbiblingua@gmail.com',
                'name' => 'Wira',
                'password' => Hash::make('pacik@276'),
            ],
        ];

        // 2. Loop through them and run the updateOrCreate logic for each
        foreach ($users as $userData) {
            User::updateOrCreate(
                ['email' => $userData['email']], // Search by unique email
                [
                    'name' => $userData['name'],
                    'password' => $userData['password'],
                ]
            );
        }
    }
}