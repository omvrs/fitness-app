<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProgramRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->role?->slug === 'admin' || $this->user()?->role?->slug === 'coach';
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string'],
            'goal' => ['required', 'string', 'max:80'],
            'difficulty' => ['required', 'string', 'max:80'],
            'duration_weeks' => ['required', 'integer', 'min:1', 'max:52'],
            'image' => ['nullable', 'url'],
            'is_featured' => ['boolean'],
            'exercises' => ['array'],
        ];
    }
}

