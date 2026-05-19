<?php

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

it('authenticates a seeded style user', function () {
    $role = Role::create(['name' => 'Membre', 'slug' => 'member']);
    User::create([
        'role_id' => $role->id,
        'name' => 'Test Member',
        'email' => 'member@example.com',
        'password' => Hash::make('password'),
        'email_verified_at' => now(),
    ]);

    $this->postJson('/api/auth/login', [
        'email' => 'member@example.com',
        'password' => 'password',
    ])->assertOk()->assertJsonStructure(['user', 'token']);
});

