<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'image_url',
        'status',       // e.g., 'draft', 'published'
        'published_at',
        'author_id',    // foreign key to users table
    ];

    public function author()
{
    return $this->belongsTo(User::class, 'author_id');
}


}
