<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;  //need it 
use Illuminate\Database\Eloquent\Model;

class Roles extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'code',
        'Status',
        'description',
        "test"
    ];
}
