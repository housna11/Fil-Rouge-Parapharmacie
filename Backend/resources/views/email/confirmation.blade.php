<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Votre commande sur ParaPlus a été reçue</title>
</head>
<body style="margin:0; padding:24px; background:#f4f9fc; font-family:Arial, sans-serif; color:#1e293b;">
    @php
        $clientEmail = $commande->email ?? optional($commande->user)->email ?? 'Non renseigné';
        $dateCommande = optional($commande->created_at)->format('d/m/Y') ?? now()->format('d/m/Y');

        $rawNom = trim((string) ($commande->nom_complet ?? ''));
        $nomFormate = $rawNom !== ''
            ? mb_strtoupper(mb_substr($rawNom, 0, 1, 'UTF-8'), 'UTF-8') . mb_substr($rawNom, 1, null, 'UTF-8')
            : '';

        $paymentText = match ($commande->payment_method) {
            'cash_on_delivery' => 'Payez en espèces à la livraison.',
            default => 'Paiement : ' . str_replace('_', ' ', (string) ($commande->payment_method ?? 'à confirmer')) . '.',
        };

        $itemsSubtotal = $commande->products->sum(function ($product) {
            $qty = (int) ($product->pivot->quantite ?? 1);
            $price = (float) ($product->pivot->prix_unitaire ?? $product->prix ?? 0);
            return $qty * $price;
        });

        $totalPayable = (float) ($commande->total ?? $itemsSubtotal);
        $subtotal = $itemsSubtotal > 0 ? $itemsSubtotal : $totalPayable;
        $shipping = max(0, $totalPayable - $subtotal);
    @endphp

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:620px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; border:1px solid #e2e8f0;">
        <tr>
            <td style="background:#0284C7; color:#ffffff; padding:22px 24px;">
                <h1 style="margin:6px 0 0; font-size:22px; font-weight:700;"><h1 style="margin:0; font-size:24px; font-weight:700; line-height:1.25;">Merci pour votre commande</h1></h1>
            </td>
        </tr>

        <tr>
            <td style="padding:24px; font-size:14px; line-height:1.65;">
                <p style="margin:0 0 12px;">Bonjour {{ $nomFormate }},</p>
                <p style="margin:0 0 12px;">
                    Pour information — nous avons reçu votre commande n°{{ $commande->id }}, elle est maintenant en cours de traitement :
                </p>
                <p style="margin:0 0 18px; font-weight:600;">{{ $paymentText }}</p>

                <div style="font-weight:700; color:#0284C7; font-size:15px; margin-bottom:10px;">
                    [Commande n°{{ $commande->id }}] ({{ $dateCommande }})
                </div>

                <table width="100%" cellpadding="9" cellspacing="0" style="border-collapse:collapse; font-size:13px; border:1px solid #cbd5e1;">
                    <thead>
                        <tr style="background:#f8fafc; color:#0f172a; text-align:left;">
                            <th style="border:1px solid #cbd5e1;">Produit</th>
                            <th style="border:1px solid #cbd5e1; text-align:center;">Quantité</th>
                            <th style="border:1px solid #cbd5e1; text-align:right;">Prix</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($commande->products as $product)
                            @php
                                $nomProduit = $product->pivot->product_nom ?? $product->nom ?? $product->name ?? 'Produit';
                                $quantite = (int) ($product->pivot->quantite ?? 1);
                                $prixUnitaire = (float) ($product->pivot->prix_unitaire ?? $product->prix ?? 0);
                                $ligneTotal = $prixUnitaire * $quantite;
                            @endphp
                            <tr>
                                <td style="border:1px solid #cbd5e1;">{{ $nomProduit }}</td>
                                <td style="border:1px solid #cbd5e1; text-align:center;">{{ $quantite }}</td>
                                <td style="border:1px solid #cbd5e1; text-align:right;">{{ number_format($ligneTotal, 2) }} DH</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>

                <div style="margin-top:18px; padding:14px 16px; background:#f8fafc; border-radius:8px; border:1px solid #e2e8f0; font-size:13px; line-height:1.75;">
                    <h2 style="margin:0 0 10px; padding-bottom:6px; border-bottom:1px solid #cbd5e1; font-size:16px; font-weight:700; color:#0284C7; line-height:1.3;">
                        Adresse de facturation
                    </h2>
                    <div><strong>Email :</strong> {{ $clientEmail }}</div>
                    <div><strong>Téléphone :</strong> {{ $commande->telephone }}</div>
                    <div><strong>Livraison ({{ $commande->ville }}) :</strong> {{ $shipping > 0 ? number_format($shipping, 2) . ' DH' : 'Gratuit (0.00 DH)' }}</div>
                    <div><strong>Adresse :</strong> {{ $commande->adresse }}</div>
                    <div style="margin-top:8px; padding-top:8px; border-top:1px solid #e2e8f0; font-size:15px; color:#0284C7;">
                        <strong>Total : {{ number_format($totalPayable, 2) }} DH</strong>
                    </div>
                </div>
            </td>
        </tr>
    </table>
</body>
</html>