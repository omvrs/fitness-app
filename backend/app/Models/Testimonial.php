<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = ['user_id', 'rating', 'body', 'is_featured'];
    protected $casts = ['is_featured' => 'boolean'];
}

