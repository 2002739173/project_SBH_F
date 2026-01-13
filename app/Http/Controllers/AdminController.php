<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Order;
use Illuminate\Http\Request;

class AdminController extends Controller
{

    public function getUsers(Request $request)
    {
        $users = User::where('role', '!=', 'admin')
            ->orderBy('created_at', $request->query('sort', 'desc')) // 'desc' = Current, 'asc' = Older
            ->paginate(15);

        return response()->json($users);
    }

    public function toggleBlock(User $user)
    {
        if ($user->role === 'admin') {
            return response()->json(['message' => 'Cannot block an admin account.'], 403);
        }

        $user->is_blocked = !$user->is_blocked;
        $user->save();

        $action = $user->is_blocked ? 'Blocked' : 'Unblocked';
        return response()->json(['message' => "User {$user->id} has been {$action}.", 'user' => $user]);
    }

    public function getGlobalOrders()
    {
        $orders = Order::with('user', 'items')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return response()->json($orders);
    }

    public function getBakeryOwners()
    {
        $owners = \App\Models\User::where('role', 'bakery_owner')->get();

        if ($owners->isEmpty()) {
            return response()->json([
                'message' => 'No bakery owners found.',
                'data' => []
            ], 200);
        }

        return response()->json([
            'message' => 'Bakery owners retrieved successfully.',
            'data' => $owners
        ], 200);
    }
}
