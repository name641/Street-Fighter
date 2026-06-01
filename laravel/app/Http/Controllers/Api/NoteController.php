<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
    /**
     * 一覧取得
     */
    public function index()
    {
        return Note::where(
            'character_id',
            $request->character_id
        )->get();
    }

    /**
     * 新規作成
     */
    public function store(Request $request)
    {
        return Note::create([
            'character_id' => $request->character_id,
            'title' => $request->title,
            'content' => $request->content
        ]);
    }

    /**
     * 1件取得
     */
    public function show(string $id)
    {
        //
    }

    /**
     * 更新
     */
    public function update(Request $request, Note $note)
    {
        $node->update([
            'title' => $request->title,
            'content' => $request->content
        ]);
        return $node;
    }

    /**
     * 削除
     */
    public function destroy(Note $note)
    {
        $note->delete();
        return response()->json([
            'message' => 'deleted'
        ]);
    }
}
