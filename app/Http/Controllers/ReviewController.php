<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Bakery;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request, Order $order)
    {

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'notes' => 'nullable|string|max:1000',
        ]);


        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }



        if ($order->status !== 'Delivered') {
            return response()->json(['message' => 'Only delivered orders can be rated.'], 400);
        }



        if ($order->review) {
            return response()->json(['message' => 'This order has already been rated.'], 400);
        }



        $review = \App\Models\Review::create([
            'user_id'   => $request->user()->id,
            'order_id'  => $order->id,
            'bakery_id' => $order->bakery_id,
            'rating'    => $validated['rating'],
            'notes'     => $validated['notes'],
        ]);

        return response()->json([
            'message' => 'Review added successfully!',
            'review'  => $review
        ], 201);
    }

    public function getBakeryReviews($id)
    {

        $bakery = Bakery::find($id);

        if (!$bakery) {
            return response()->json(['message' => 'Bakery not found.'], 404);
        }



        $reviews = $bakery->reviews()
            ->with([
                'user:id,name,email',
                'order:id,order_number,status'
            ])
            ->latest()
            ->paginate(20);

        return response()->json([
            'admin_report' => 'Review report for ' . $bakery->name,
            'bakery_id' => $bakery->id,
            'rating_average' => $bakery->rating_average,
            'reviews' => $reviews
        ], 200);
    }
}
