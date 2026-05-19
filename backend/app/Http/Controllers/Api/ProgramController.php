<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProgramRequest;
use App\Http\Resources\ProgramResource;
use App\Models\Program;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProgramController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return ProgramResource::collection(Program::query()->with('exercises')->latest()->paginate());
    }

    public function store(ProgramRequest $request): ProgramResource
    {
        $program = Program::create($request->validated());

        return new ProgramResource($program);
    }

    public function show(Program $program): ProgramResource
    {
        return new ProgramResource($program->load('exercises'));
    }

    public function update(ProgramRequest $request, Program $program): ProgramResource
    {
        $program->update($request->validated());

        return new ProgramResource($program->refresh());
    }

    public function destroy(Program $program): \Illuminate\Http\Response
    {
        $program->delete();

        return response()->noContent();
    }
}

