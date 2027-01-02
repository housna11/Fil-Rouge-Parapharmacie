<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        if ($request->user()?->role !== 'admin') {
            return response()->json([
                'message' => 'Accès réservé aux administrateurs.',
            ], 403);
        }
        $user = $request->user();
        return response()->json([
            'unread_count'  => $user->unreadNotifications()->count(),
            'notifications' => $user->notifications()->latest()->take(20)->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function markAsRead(Request $request, string $id)
    {
        if ($request->user()?->role !== 'admin') {
            return response()->json([
                'message' => 'Accès réservé aux administrateurs.',
            ], 403);
        }

        $user = $request->user();
        $notification = $user->notifications()
            ->where('id', $id)
            ->firstOrFail();

        $notification->markAsRead();
        return response()->json([
            'message'      => 'Notification marquée comme lue',
            'unread_count' => $user->unreadNotifications()->count(),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function markAllAsRead(Request $request)
    {
        if ($request->user()?->role !== 'admin') {
            return response()->json([
                'message' => 'Accès réservé aux administrateurs.',
            ], 403);
        }

        $request->user()
            ->unreadNotifications()
            ->update(['read_at' => now()]);

        return response()->json([
            'message'      => 'Toutes les notifications sont marquées comme lues',
            'unread_count' => 0,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
