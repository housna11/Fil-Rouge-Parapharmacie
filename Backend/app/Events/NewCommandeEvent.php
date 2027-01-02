<?php

namespace App\Events;
use App\Models\Commande;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NewCommandeEvent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */
    public function __construct(public Commande $commande)
    {
        //
    }

    public function broadcastOn(): Channel
    {
        return new Channel('admin.commandes');
    }
    public function broadcastAs(): string
    {
        return 'commande.created';
    }
    public function broadcastWith(): array
    {
        return [
            'id' => $this->commande->id,
            'total' => $this->commande->total ?? null,
            'ville' => $this->commande->ville ?? null,
            'created_at' => optional($this->commande->created_at)->toIso8601String(),
        ];
    }
}
