<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Newsletter;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|unique:newsletters,email',
        ], [
            'email.required' => 'Veuillez entrer votre adresse e-mail.',
            'email.email'    => 'Veuillez entrer une adresse e-mail valide.',
            'email.unique'   => 'Cette adresse e-mail est déjà inscrite à notre newsletter.',
        ]);

        Newsletter::create([
            'email' => strtolower(trim($validated['email'])),
        ]);

        return response()->json([
            'message' => 'Merci pour votre inscription à la newsletter ParaPlus !',
        ], 201);
    }
}
