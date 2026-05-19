<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogPostController extends Controller
{
    public function index(Request $request)
    {
        return BlogPost::query()
            ->with('category')
            ->when($request->search, fn ($query, $search) => $query->where('title', 'like', "%{$search}%"))
            ->when($request->category, fn ($query, $category) => $query->whereHas('category', fn ($q) => $q->where('slug', $category)))
            ->latest('published_at')
            ->paginate();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category_id' => ['required', 'exists:categories,id'],
            'title' => ['required', 'string'],
            'excerpt' => ['required', 'string'],
            'content' => ['required', 'string'],
            'tags' => ['nullable', 'array'],
            'published_at' => ['nullable', 'date'],
        ]);

        return BlogPost::create([...$data, 'user_id' => $request->user()->id, 'slug' => Str::slug($data['title'])]);
    }

    public function show(BlogPost $blog)
    {
        return $blog->load('category', 'comments');
    }

    public function update(Request $request, BlogPost $blog)
    {
        $blog->update($request->all());

        return $blog->refresh();
    }

    public function destroy(BlogPost $blog): \Illuminate\Http\Response
    {
        $blog->delete();

        return response()->noContent();
    }
}

