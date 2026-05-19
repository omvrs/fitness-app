<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProgressEntry extends Model
{
    protected $fillable = ['user_id', 'weight_kg', 'body_fat_percentage', 'bmi', 'measurements', 'workout_history', 'photos', 'recorded_at'];
    protected $casts = ['measurements' => 'array', 'workout_history' => 'array', 'photos' => 'array', 'recorded_at' => 'date'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

