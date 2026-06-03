<?php
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\CharacterController;
use App\Http\Controllers\Api\NoteController;

Route::apiResource(
    'characters',
    CharacterController::class
);

Route::apiResource(
    'notes',
    NoteController::class
);

Route::get(
    '/characters/{character}/notes',
    [NoteController::class, 'index']
);