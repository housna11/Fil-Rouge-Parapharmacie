<?php

namespace App\Notifications;

use App\Models\Commande;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewCommandeNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public Commande $commande)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable)
    {
       //
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $clientName = $this->commande->nom_complet ?: ($this->commande->user?->nom ?? 'Client');

        return [
            'commande_id' => $this->commande->id,
            'total'       => (float) $this->commande->total,
            'client'      => $clientName,
            'status'      => $this->commande->status,
            'message'     => 'Nouvelle commande #' . $this->commande->id . ' - ' . $clientName,
        ];
    }
}
