<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bakery extends Model
{
    use HasFactory;
    protected $fillable = ['name', 'user_id', 'city', 'latitude', 'longitude', 'description', 'image_url', 'rating_average'];

    /**
     * العلاقة مع منتجات المخبز.
     */
    public function products()
    {
        return $this->hasMany(Product::class);
    }

    /**
     * العلاقة مع تقييمات المخبز.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function owner()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
