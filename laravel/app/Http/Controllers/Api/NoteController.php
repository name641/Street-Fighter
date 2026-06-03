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
    public function index(Request $request)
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
            'content' => $request->content,
            'gif_url' => $request->gif_url,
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
        $note->update([
            'title' => $request->title,
            'content' => $request->content,
            'gif_url' => $request->gif_url
        ]);
        return $note;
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
