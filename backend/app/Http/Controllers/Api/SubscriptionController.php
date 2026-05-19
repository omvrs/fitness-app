<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Subscription;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    public function checkout(Request $request): JsonResponse
    {
        $data = $request->validate(['plan' => ['required', 'in:free,pro,premium']]);

        $subscription = Subscription::updateOrCreate(
            ['user_id' => $request->user()->id],
            ['plan' => $data['plan'], 'status' => 'active', 'starts_at' => now()]
        );

        return response()->json([
            'subscription' => $subscription,
            'checkout_url' => config('services.stripe.key') ? 'https://checkout.stripe.com/' : null,
        ]);
    }

    public function current(Request $request): JsonResponse
    {
        return response()->json($request->user()->subscriptions()->latest()->first());
    }
}

