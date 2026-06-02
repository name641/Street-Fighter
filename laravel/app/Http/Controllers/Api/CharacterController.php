<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Character;

class CharacterController extends Controller
{
    public function index()
    {
        return Character::all();
    }

    public function store(Request $request)
    {
        return Character::create([
            'name' => $request->name
        ]);
    }

    public function show(Character $character)
    {
        return $character;
    }

    public function update(Request $request, Character $character)
    {
        $character->update([
            'name' => $request->name,
        ]);
        return $character;
    }

    public function destroy(Character $character)
    {
        $character->delete();
        return response()->json([
            'message' => 'deleted'
        ]);
    }
}
