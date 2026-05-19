<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Program extends Model
{
    protected $fillable = ['title', 'description', 'goal', 'difficulty', 'duration_weeks', 'image', 'is_featured'];
    protected $casts = ['is_featured' => 'boolean'];

    public function exercises(): BelongsToMany
    {
        return $this->belongsToMany(Exercise::class, 'program_exercises')
            ->withPivot(['sets', 'repetitions', 'rest_seconds', 'day', 'sort_order'])
            ->withTimestamps();
    }
}

