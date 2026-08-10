<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    //telling laravel which fields can be mass-assigned safely...
    protected $fillable = [
        'name'
    ];    
}
