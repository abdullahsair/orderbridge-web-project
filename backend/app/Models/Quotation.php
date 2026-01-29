<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quotation extends Model
{
    use HasFactory;

    protected $fillable = [
        'company',
        'email',
        'category',
        'quantity',
        'tier',
        'details',
        'file_path',
        'vendor_offer',
        'status',
        'user_id',
    ];
}
