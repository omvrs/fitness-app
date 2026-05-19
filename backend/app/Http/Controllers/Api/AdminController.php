<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Program;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AdminController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'users' => User::count(),
            'programs' => Program::count(),
            'subscriptions' => Subscription::count(),
            'revenue_cents' => Payment::where('status', 'paid')->sum('amount_cents'),
        ]);
    }

    public function usersGrowth(): JsonResponse
    {
        return response()->json(User::selectRaw('DATE(created_at) as date, COUNT(*) as total')->groupBy('date')->orderBy('date')->get());
    }

    public function revenue(): JsonResponse
    {
        return response()->json(Payment::selectRaw('DATE(created_at) as date, SUM(amount_cents) as total')->where('status', 'paid')->groupBy('date')->orderBy('date')->get());
    }

    public function popularPrograms(): JsonResponse
    {
        return response()->json(Program::withCount('exercises')->orderByDesc('exercises_count')->limit(10)->get());
    }

    public function export(string $type): JsonResponse
    {
        abort_unless(in_array($type, ['pdf', 'xlsx'], true), 404);

        return response()->json(['message' => "Export {$type} prêt à brancher avec DomPDF ou Laravel Excel."]);
    }
}

