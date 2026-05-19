<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\NutritionPlanResource;
use App\Models\NutritionPlan;
use Illuminate\Http\Request;

class NutritionPlanController extends Controller
{
    public function index(Request $request)
    {
        return NutritionPlanResource::collection(
            NutritionPlan::query()
                ->with('meals')
                ->when($request->goal, fn ($query, $goal) => $query->where('goal', $goal))
                ->paginate()
        );
    }

    public function store(Request $request): NutritionPlanResource
    {
        $data = $request->validate([
            'title' => ['required', 'string'],
            'description' => ['required', 'string'],
            'goal' => ['required', 'string'],
            'calories' => ['required', 'integer'],
            'protein_g' => ['required', 'integer'],
            'carbs_g' => ['required', 'integer'],
            'fat_g' => ['required', 'integer'],
            'shopping_list' => ['nullable', 'array'],
        ]);

        return new NutritionPlanResource(NutritionPlan::create($data));
    }

    public function show(NutritionPlan $nutritionPlan): NutritionPlanResource
    {
        return new NutritionPlanResource($nutritionPlan->load('meals'));
    }

    public function update(Request $request, NutritionPlan $nutritionPlan): NutritionPlanResource
    {
        $nutritionPlan->update($request->all());

        return new NutritionPlanResource($nutritionPlan->refresh()->load('meals'));
    }

    public function destroy(NutritionPlan $nutritionPlan): \Illuminate\Http\Response
    {
        $nutritionPlan->delete();

        return response()->noContent();
    }
}

