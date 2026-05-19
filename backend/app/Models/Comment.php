<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    protected $fillable = ['user_id', 'blog_post_id', 'body', 'is_approved'];
    protected $casts = ['is_approved' => 'boolean'];
}

