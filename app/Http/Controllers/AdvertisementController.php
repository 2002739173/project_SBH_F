<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdvertisementController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:500',
            'ad_link' => 'nullable|url|max:255',
            'picture' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $imagePath = $request->file('picture')->store('public/ads');
        $imageUrl = Storage::url($imagePath);

        Advertisement::where('is_active', true)->update(['is_active' => false]);

        $ad = Advertisement::create([
            'message' => $request->message,
            'ad_link' => $request->ad_link,
            'image_url' => $imageUrl,
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Advertisement published successfully.',
            'advertisement' => $ad
        ], 201);
    }


    public function getActiveAd()
    {
        $ad = Advertisement::where('is_active', true)->latest()->first();

        if (!$ad) {
            return response()->json(['message' => 'No active advertisement found.'], 404);
        }

        return response()->json($ad);
    }
}
