<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exercise extends Model
{
    protected $fillable = ['name', 'muscle_group', 'difficulty', 'equipment', 'instructions', 'media_url', 'common_mistakes'];
    protected $casts = ['common_mistakes' => 'array'];
}

