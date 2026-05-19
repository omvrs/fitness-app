<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $role = Role::where('slug', 'member')->firstOrFail();
        $user = User::create([...$data, 'role_id' => $role->id]);
        $user->profile()->create(['locale' => $request->input('locale', 'fr')]);

        event(new Registered($user));

        return response()->json([
            'user' => $user->load('role', 'profile'),
            'token' => $user->createToken('web')->plainTextToken,
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $credentials['email'])->with('role', 'profile')->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages(['email' => 'Identifiants invalides.']);
        }

        return response()->json([
            'user' => $user,
            'token' => $user->createToken('web')->plainTextToken,
        ]);
    }

    public function user(Request $request): JsonResponse
    {
        return response()->json($request->user()->load('role', 'profile'));
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $data = $request->validate([
            'phone' => ['nullable', 'string', 'max:40'],
            'goal' => ['nullable', 'string', 'max:120'],
            'height_cm' => ['nullable', 'integer', 'min:80', 'max:260'],
            'weight_kg' => ['nullable', 'numeric', 'min:20', 'max:400'],
            'locale' => ['nullable', 'in:fr,en,ar'],
            'bio' => ['nullable', 'string'],
        ]);

        $request->user()->profile()->updateOrCreate(['user_id' => $request->user()->id], $data);

        return response()->json($request->user()->load('role', 'profile'));
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->json(['message' => 'Déconnexion réussie.']);
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $request->validate(['email' => ['required', 'email']]);
        Password::sendResetLink($request->only('email'));

        return response()->json(['message' => 'Lien de réinitialisation envoyé.']);
    }

    public function resetPassword(Request $request): JsonResponse
    {
        return response()->json(['message' => 'Endpoint prêt pour Password::reset avec token.']);
    }

    public function sendVerification(Request $request): JsonResponse
    {
        $request->user()->sendEmailVerificationNotification();

        return response()->json(['message' => 'Email de vérification envoyé.']);
    }
}

