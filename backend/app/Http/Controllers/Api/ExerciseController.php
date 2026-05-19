<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ExerciseResource;
use App\Models\Exercise;
use Illuminate\Http\Request;

class ExerciseController extends Controller
{
    public function index(Request $request)
    {
        return ExerciseResource::collection(
            Exercise::query()
                ->when($request->muscle_group, fn ($query, $group) => $query->where('muscle_group', $group))
                ->when($request->search, fn ($query, $search) => $query->where('name', 'like', "%{$search}%"))
                ->paginate()
        );
    }

    public function store(Request $request): ExerciseResource
    {
        $data = $request->validate([
            'name' => ['required', 'string'],
            'muscle_group' => ['required', 'string'],
            'difficulty' => ['required', 'string'],
            'equipment' => ['nullable', 'string'],
            'instructions' => ['required', 'string'],
            'media_url' => ['nullable', 'url'],
            'common_mistakes' => ['nullable', 'array'],
        ]);

        return new ExerciseResource(Exercise::create($data));
    }

    public function show(Exercise $exercise): ExerciseResource
    {
        return new ExerciseResource($exercise);
    }

    public function update(Request $request, Exercise $exercise): ExerciseResource
    {
        $exercise->update($request->all());

        return new ExerciseResource($exercise->refresh());
    }

    public function destroy(Exercise $exercise): \Illuminate\Http\Response
    {
        $exercise->delete();

        return response()->noContent();
    }
}

