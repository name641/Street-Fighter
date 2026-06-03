<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = [
        'character_id',
        'title',
        'content',
        'gif_url'
    ];

    public function caharacter(){
        return $this->belongsTo(Character::class);
    }
}
