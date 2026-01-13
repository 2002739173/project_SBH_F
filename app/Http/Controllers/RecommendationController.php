<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\Bakery;

class RecommendationController extends Controller
{
    // 🔹 إرجاع بيانات المستخدم + المخابز لـ FastAPI
    public function getRecommendationData(Request $request)
    {
        $user = auth()->user(); // أو أي طريقة لجلب موقع المستخدم

        $payload = [
            "user" => [
                "latitude" => $user->latitude,
                "longitude" => $user->longitude,
            ],
            "bakeries" => Bakery::all()->toArray(),
            "limit" => $request->input("limit", 5),
        ];

        return response()->json($payload);
    }

    // 🔹 إرسال البيانات إلى FastAPI وإرجاع النتيجة
    public function forwardToFastAPI(Request $request)
    {
        $response = Http::post("http://127.0.0.1:8000/recommend");

        if ($response->failed()) {
            return response()->json(["error" => "FastAPI service not available"], 500);
        }

        return $response->json();
    }
}