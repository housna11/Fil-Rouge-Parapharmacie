<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ContactMessage;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => ['required', 'string', 'max:255'],
            'telephone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'sujet' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $contactMessage = ContactMessage::create([
            'nom' => $validated['nom'],
            'telephone' => $validated['telephone'],
            'email' => $validated['email'] ?: null,
            'sujet' => $validated['sujet'] ?: "Demande d'information",
            'message' => $validated['message'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Votre message a bien été enregistré.',
            'data' => $contactMessage,
        ], 201);
    }
}
