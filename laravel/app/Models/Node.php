<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Node extends Model
{
    protected $fillable = [
        'character_id',
        'title',
        'content'
    ];

    public function caharacter(){
        return $this->belongsTo(Character::class);
    }
}
