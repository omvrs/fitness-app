<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProgressEntryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return (bool) $this->user();
    }

    public function rules(): array
    {
        return [
            'weight_kg' => ['required', 'numeric', 'min:20', 'max:400'],
            'body_fat_percentage' => ['nullable', 'numeric', 'min:1', 'max:80'],
            'bmi' => ['nullable', 'numeric', 'min:10', 'max:80'],
            'measurements' => ['nullable', 'array'],
            'workout_history' => ['nullable', 'array'],
            'photos' => ['nullable', 'array'],
            'recorded_at' => ['required', 'date'],
        ];
    }
}

