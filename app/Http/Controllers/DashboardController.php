<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Booking;
use App\Models\Bakery;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DashboardController extends Controller
{
    private function getBakeryOwnerId(Request $request)
    {
        $user = $request->user();
        if ($user->role !== 'bakery_owner' || !$user->bakery_id) {
            abort(403, 'Unauthorized access: You are not a bakery owner.');
        }
        return $user->bakery_id;
    }

public function getOrders(Request $request)
{
    $userId = auth()->id();

    $orders = Order::whereIn(
            'bakery_id',
            Bakery::where('user_id', $userId)->select('id')
        )
        ->with([
            'user',
            'items.product',
            'bakery' // اختياري إذا بدك اسم المخبز
        ])
        ->orderBy('created_at', 'desc')
        ->paginate(10);

    return response()->json($orders);
}
    public function updateOrderStatus(Request $request, Order $order)
    {
    
        $request->validate([
            'status' => ['required', 'string', Rule::in(['In Progress', 'Delivered', 'Canceled'])],
        ]);

        $order->status = $request->status;
        $order->save();

        return response()->json(['message' => 'Order status updated successfully.', 'order' => $order]);
    }

    public function getOrderDetail(Request $request, Order $order)
    {
        $this->getBakeryOwnerId($request);
        $order->load('items');

        return response()->json([
            'order_detail' => $order,
            'user_details' => $order->user,
            'items' => $order->items
        ]);
    }


    // public function getBookings(Request $request)
    // {
    //     $bakeryId = $this->getBakeryOwnerId($request);

    //     $bookings = Booking::where('bakery_id', $bakeryId)
    //         ->with('user')
    //         ->orderBy('booking_date', 'desc')
    //         ->paginate(10);

    //     return response()->json($bookings);
    // }

    // public function updateBookingStatus(Request $request, Booking $booking)
    // {
    //     $bakeryId = $this->getBakeryOwnerId($request);
    //     if ($booking->bakery_id !== $bakeryId) {
    //         abort(403, 'Unauthorized access to this booking.');
    //     }

    //     $request->validate([
    //         'status' => ['required', 'string', Rule::in(['Confirmed', 'Denied', 'None'])],
    //     ]);

    //     $booking->status = $request->status;
    //     $booking->save();

    //     return response()->json(['message' => 'Booking status updated.', 'booking' => $booking]);
    // }


    // public function editBookingDate(Request $request, $bookingId)
    // {
    //     $validated = $request->validate([
    //         'booking_date' => 'required|string',
    //     ]);

    //     $dateString = $validated['booking_date'];

    //     $dateObject = \DateTime::createFromFormat('Y/m/d H A', $dateString);

    //     if (!$dateObject || $dateObject->format('Y/m/d H A') !== $dateString) {
    //         return response()->json([
    //             'message' => 'The booking date format is invalid.',
    //             'errors' => [
    //                 'booking_date' => ['The date must be in the format YYYY/MM/DD HH AM/PM (e.g., 2025/11/30 08 AM).']
    //             ]
    //         ], 422);
    //     }

    //     $booking = Booking::findOrFail($bookingId);

    //     $userBakeryId = (int) $request->user()->bakery_id;


    //     if ((int) $booking->bakery_id !== $userBakeryId) {

    //         abort(403, 'Unauthorized access: The booking does not belong to your bakery.');
    //     }


    //     try {
    //         $newDbFormatDate = $dateObject->format('Y-m-d H:i:s');


    //         if ($booking->booking_date === $newDbFormatDate) {
    //             return response()->json(['message' => 'Booking date is already set to this value.', 'booking' => $booking], 200);
    //         }

    //         $booking->booking_date = $newDbFormatDate;
    //         $booking->save();

    //         return response()->json(['message' => 'Booking date updated successfully.', 'booking' => $booking], 200);
    //     } catch (\Exception $e) {

    //         return response()->json(['message' => 'An error occurred while attempting to save the booking.'], 500);
    //     }
}
