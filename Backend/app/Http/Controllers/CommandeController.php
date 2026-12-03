<?php

namespace App\Http\Controllers;

use App\Mail\ConfirmationCommandeMail;
use App\Models\Commande;
use App\Models\Panier;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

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

        $villes = config('livraison.villes', []);
        $defaultFee = (float) config('livraison.default_fee', 40);
        $freeThreshold = (float) config('livraison.free_shipping_threshold', 500);

        $fraisLivraison = ($freeThreshold > 0 && $sousTotal >= $freeThreshold)
            ? 0.0
            : (float) ($villes[$validated['ville']] ?? $defaultFee);

        $totalFinal = $sousTotal + $fraisLivraison;
        $paymentMethod = $validated['payment_method'] ?? 'cash_on_delivery';

        $commande = Commande::create([
            'user_id' => $user->id,
            'panier_id' => $panier?->id,
            'status' => 'en_attente',
            'sous_total' => $sousTotal,
            'frais_livraison' => $fraisLivraison,
            'total' => $totalFinal,
            'nom_complet' => $validated['nom_complet'],
            'email' => $validated['email'],
            'telephone' => $validated['telephone'],
            'ville' => $validated['ville'],
            'adresse' => $validated['adresse'],
            'payment_method' => $paymentMethod,
            'payment_status' => $paymentMethod === 'card' ? 'paid' : 'pending',
        ]);

        foreach ($lignesCommande as $ligne) {
            $product = $ligne['product'];
            $commande->products()->attach($product->id, [
                'product_nom' => $product->nom,
                'product_image' => $product->image,
                'prix_unitaire' => $ligne['prix_unitaire'],
                'quantite' => $ligne['quantite'],
            ]);
        }

        if ($panier) {
            $panier->products()->detach();
            $panier->update(['total' => 0]);
        }

        $commande->load(['user', 'products']);

        if (!empty($commande->email)) {
            Mail::to($commande->email)->send(new ConfirmationCommandeMail($commande));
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