<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    //telling laravel which fields can be mass-assigned safely...
    protected $fillable = [
        'title',
        'description',
        'category',
        'image_path'
    ];
}
