<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\RegisterRequest;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Http;

class AuthController extends Controller
{
public function register(RegisterRequest $request)
    {
    $user = User::create([
        'nom' => $request->nom,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => 'client',
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Inscription réussie',
        'user' => $user,
        'token' => $token,
    ],201);

    }

    public function login(LoginRequest $request)
    {
        $user = User::where('email', $request->email)->first();

    if (! $user || ! Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Email ou mot de passe incorrect'], 401);
    }

    $token = $user->createToken('token')->plainTextToken;

    return response()->json([
        'message' => 'Connexion réussie',
        'user' => $user,
        'token' => $token,
    ]);

    }

    public function googleLogin(Request $request)
    {
    $request->validate([
        'access_token' => ['nullable', 'string', 'required_without:credential'],
        'credential'   => ['nullable', 'string', 'required_without:access_token'],
    ]);

    $googleData = null;

    if ($request->filled('access_token')) {
        $response = Http::withToken($request->access_token)
            ->get('https://www.googleapis.com/oauth2/v3/userinfo');

        if ($response->failed()) {
            return response()->json(['message' => 'Token Google invalide'], 401);
        }
        $info = $response->json();
        if (empty($info['email']) || empty($info['email_verified'])) {
            return response()->json(['message' => 'Email Google non vérifié'], 422);
        }
        $googleData = [
            'email' => strtolower(trim($info['email'])),
            'nom'   => trim($info['name'] ?? '') ?: explode('@', strtolower($info['email']))[0],
        ];
    }

    if (! $googleData && $request->filled('credential')) {
        $response = Http::get('https://oauth2.googleapis.com/tokeninfo', [
            'id_token' => $request->credential,
        ]);

        if ($response->failed()) {
            return response()->json(['message' => 'Token Google invalide'], 401);
        }

        $info = $response->json();
        if (empty($info['email']) || ($info['email_verified'] ?? 'false') !== 'true') {
            return response()->json(['message' => 'Email Google non vérifié'], 401);
        }

        $googleData = [
            'email' => strtolower(trim($info['email'])),
            'nom'   => trim($info['name'] ?? '') ?: explode('@', strtolower($info['email']))[0],
        ];
    }

    $user = User::where('email', $googleData['email'])->first();
    if (! $user) {
        $user = User::create([
            'nom'      => $googleData['nom'],
            'email'    => $googleData['email'],
            'password' => Hash::make(Str::random(24)),
            'role'     => 'client',
        ]);
    }

    $token = $user->createToken('google_token')->plainTextToken;
    return response()->json([
        'message' => 'Connexion réussie',
        'user'    => $user,
        'token'   => $token,
    ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie',
        ]);
    }

}
