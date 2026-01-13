<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{

    public function toggleFavorite(Request $request, Product $product)
    {
        $user = $request->user();

        if ($user->favoriteProducts()->where('product_id', $product->id)->exists()) {

            $user->favoriteProducts()->detach($product->id);
            $message = 'Removed from favorites.';
            $isFavorite = false;
        } else {

            $user->favoriteProducts()->attach($product->id);
            $message = 'Added to favorites.';
            $isFavorite = true;
        }

        return response()->json(['message' => $message, 'is_favorite' => $isFavorite]);
    }

    public function index(Request $request)
    {
        $favorites = $request->user()->favoriteProducts()->paginate(10);

        return response()->json($favorites);
    }
}
