<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProgressEntryRequest;
use App\Http\Resources\ProgressEntryResource;
use App\Models\ProgressEntry;

class ProgressController extends Controller
{
    public function index()
    {
        return ProgressEntryResource::collection(
            request()->user()->progressEntries()->latest('recorded_at')->paginate()
        );
    }

    public function store(ProgressEntryRequest $request): ProgressEntryResource
    {
        return new ProgressEntryResource($request->user()->progressEntries()->create($request->validated()));
    }

    public function show(ProgressEntry $progress): ProgressEntryResource
    {
        abort_unless($progress->user_id === request()->user()->id || request()->user()->role?->slug !== 'member', 403);

        return new ProgressEntryResource($progress);
    }

    public function update(ProgressEntryRequest $request, ProgressEntry $progress): ProgressEntryResource
    {
        abort_unless($progress->user_id === $request->user()->id, 403);
        $progress->update($request->validated());

        return new ProgressEntryResource($progress->refresh());
    }

    public function destroy(ProgressEntry $progress): \Illuminate\Http\Response
    {
        abort_unless($progress->user_id === request()->user()->id, 403);
        $progress->delete();

        return response()->noContent();
    }
}

