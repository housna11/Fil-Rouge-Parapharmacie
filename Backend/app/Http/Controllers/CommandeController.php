<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Mail\ConfirmationCommandeMail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use App\Models\Commande;
use App\Models\Panier;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Events\NewCommandeEvent;
use App\Notifications\NewCommandeNotification;
use Illuminate\Support\Facades\Notification;

class CommandeController extends Controller
{
    public function index()
    {
        return Commande::with(['user', 'products'])->latest()->get();
    }
    public function store(Request $request)
    {
    $validated = $request->validate([
        'nom_complet' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'telephone' => 'required|string|max:30',
        'ville' => 'required|string|max:100',
        'adresse' => 'required|string',
        'payment_method' => 'nullable|string|in:cash_on_delivery,card',
        'items' => 'nullable|array',
        'items.*.product_id' => 'required_with:items|exists:products,id',
        'items.*.quantite' => 'required_with:items|integer|min:1',
    ]);

        $user = $request->user();
        $panier = Panier::where('user_id', $user->id)
            ->with('products')
            ->first();

        $lignesCommande = [];
        $sousTotal = 0;

        if ($panier && $panier->products->isNotEmpty()) {
            foreach ($panier->products as $product) {
                $quantite = max(1, (int) ($product->pivot->quantite ?? 1));
                $prixUnitaire = (float) $product->prix;
                $sousTotal += $prixUnitaire * $quantite;

                $lignesCommande[] = [
                    'product' => $product,
                    'quantite' => $quantite,
                    'prix_unitaire' => $prixUnitaire,
                ];
            }
        } elseif (!empty($validated['items'])) {
            foreach ($validated['items'] as $item) {
            $product = Product::find($item['product_id']);
            if (!$product) continue;

            $quantite = max(1, (int) $item['quantite']);
            $prixUnitaire = (float) $product->prix;
            $sousTotal += $prixUnitaire * $quantite;

            $lignesCommande[] = [
                'product' => $product,
                'quantite' => $quantite,
                'prix_unitaire' => $prixUnitaire,
            ];
        }
    }

        if (empty($lignesCommande)) {
            return response()->json(['message' => 'Panier vide'], 400);
        }

        $paymentMethod = $validated['payment_method'] ?? 'cash_on_delivery';

            try {
                $commande = DB::transaction(function () use (
                    $user,
                    $validated,
                    $lignesCommande,
                    $sousTotal,
                    $paymentMethod,
                    $panier
                ) {
            foreach ($lignesCommande as $ligne) {
                $product = Product::lockForUpdate()->find($ligne['product']->id);
                if (!$product || $product->stock < $ligne['quantite']) {
                    throw new \RuntimeException('Stock insuffisant pour ' . $ligne['product']->nom);
                }
            }

            $commande = Commande::create([
                'user_id' => $user->id,
                'status' => 'en_attente',
                'total' => $sousTotal,
                'nom_complet' => $validated['nom_complet'],
                'telephone' => $validated['telephone'],
                'ville' => $validated['ville'],
                'adresse' => $validated['adresse'],
                'payment_method' => $paymentMethod,
                'payment_status' => $paymentMethod === 'card' ? 'paid' : 'pending',
            ]);

            foreach ($lignesCommande as $ligne) {
                $product = Product::lockForUpdate()->find($ligne['product']->id);

                $commande->products()->attach($product->id, [
                    'product_nom' => $product->nom,
                    'product_image' => $product->image,
                    'prix_unitaire' => $ligne['prix_unitaire'],
                    'quantite' => $ligne['quantite'],
                ]);

                $product->decrement('stock', $ligne['quantite']);
            }

            if ($panier) {
                $panier->products()->detach();
                $panier->update(['total' => 0]);
            }

            return $commande;
        });
            } catch (\RuntimeException $e) {
                return response()->json(['message' => $e->getMessage()], 400);
            }

            $commande->load(['user', 'products']);

            try {
            event(new NewCommandeEvent($commande));
            } catch (\Throwable $e) {
                Log::error('Erreur broadcast commande #' . $commande->id . ': ' . $e->getMessage());
            }

            $commande->loadMissing('user:id,nom,email');
            $admins = User::where('role', 'admin')->get();
            if ($admins->isNotEmpty()) {
            try {
                Notification::send($admins, new NewCommandeNotification($commande));
            } catch (\Throwable $e) {
                Log::error('Erreur notification commande #' . $commande->id . ': ' . $e->getMessage());
            }
            }

           $destinataire = $validated['email'] ?? $commande->email ?? $commande->user?->email;

            if (!empty($destinataire)) {
                try {
                    Mail::to($destinataire)->send(new ConfirmationCommandeMail($commande));
                } catch (\Throwable $e) {
                    Log::error('Erreur envoi email commande #' . $commande->id . ': ' . $e->getMessage());
                }
            }

            return response()->json([
                'message' => 'Commande créée avec succès',
                'commande' => $commande,
            ], 201);
        }
    public function destroy(Commande $commande)
    {
        $commande->delete();
        return response()->json(['message' => 'Commande supprimée']);
    }
}