<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProgressEntryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'weight_kg' => $this->weight_kg,
            'body_fat_percentage' => $this->body_fat_percentage,
            'bmi' => $this->bmi,
            'measurements' => $this->measurements,
            'workout_history' => $this->workout_history,
            'photos' => $this->photos,
            'recorded_at' => $this->recorded_at,
        ];
    }
}

