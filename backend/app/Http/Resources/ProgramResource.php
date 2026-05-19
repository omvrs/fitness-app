<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProgramResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'goal' => $this->goal,
            'difficulty' => $this->difficulty,
            'duration_weeks' => $this->duration_weeks,
            'image' => $this->image,
            'is_featured' => $this->is_featured,
            'exercises' => ExerciseResource::collection($this->whenLoaded('exercises')),
        ];
    }
}

