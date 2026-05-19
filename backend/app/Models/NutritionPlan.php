<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class NutritionPlan extends Model
{
    protected $fillable = ['title', 'description', 'goal', 'calories', 'protein_g', 'carbs_g', 'fat_g', 'shopping_list'];
    protected $casts = ['shopping_list' => 'array'];

    public function meals(): HasMany
    {
        return $this->hasMany(Meal::class);
    }
}

