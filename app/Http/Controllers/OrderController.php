<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;  
use App\Models\Product; 

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = $request->user()->orders()
            ->with('items')
            ->orderBy('created_at', 'desc')
            ->get()
            ->groupBy('status');

        return response()->json($orders);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date|after_or_equal:today',
            'quantity' => 'required|integer|min:1',
            'bread_type' => 'required|string|max:255',
            'bread_size' => 'required|string|max:255',
            'special_notes' => 'nullable|string',
            'item_price' => 'required|numeric|min:0.01',
        ]);

        try {
            DB::beginTransaction();


            $totalPrice = $validated['quantity'] * $validated['item_price'];


            $order = Order::create([
                'user_id' => $request->user()->id,
                'order_number' => '#' . rand(100000, 999999),
                'delivery_date' => $validated['date'],
                'total_price' => $totalPrice,
                'special_notes' => $validated['special_notes'],
                'status' => 'Confirmed',
            ]);


            OrderItem::create([
                'order_id' => $order->id,
                'bread_type' => $validated['bread_type'],
                'bread_size' => $validated['bread_size'],
                'quantity' => $validated['quantity'],
                'price' => $validated['item_price'],
            ]);

            DB::commit();


            return response()->json([
                'message' => 'Order Complete',
                'order' => $order->load('items')
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Order creation failed.', 'error' => $e->getMessage()], 500);
        }
    }


    public function cancel(Request $request, Order $order)
    {

        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized or order not found.'], 403);
        }


        if ($order->status !== 'Confirmed' && $order->status !== 'In Progress') {
            return response()->json(['message' => 'Order cannot be canceled at this stage.'], 400);
        }


        $order->update(['status' => 'Canceled']);

        return response()->json(['message' => 'Order #' . $order->order_number . ' has been canceled.'], 200);
    }
         public function deleteOrder($id)
    {
     
         $order = Order::find($id);

        if (!$order) {
            return response()->json(['message' => 'المنتج غير موجود.'], 404);
        }

          $order->delete();

        return response()->json([
          'message' => 'Order deleted successfully'
        ], 200);
    }

    public function submitOrder(Request $request)
    {
        // 1. التحقق من صحة البيانات
        $validatedData = $request->validate([
            'bakery_id' => 'required|exists:bakeries,id', 
            // نستخدم delivery_date كـ "موعد الاستلام" للقفل
            'delivery_date' => 'required|date|after_or_equal:now|date_format:Y-m-d H:i:s', 
            'payment_method' => 'required|string',
            'special_notes' => 'nullable|string',
            
            // تفاصيل المنتجات
            'products' => 'required|array|min:1',
            'products.*.product_id' => 'required|exists:products,id',
            'products.*.quantity' => 'required|integer|min:1',
            // بيانات إضافية موجودة في OrderItem model
            'products.*.bread_type' => 'required|string', 
            'products.*.bread_size' => 'required|string',
        ]);

        $user = $request->user();
        $bakeryId = $validatedData['bakery_id'];
        $deliveryDate = $validatedData['delivery_date'];

        // 2. معالجة المنتجات وحساب السعر (خارج الـ Transaction)
        $productIds = collect($validatedData['products'])->pluck('product_id')->toArray();
        $products = Product::whereIn('id', $productIds)->get()->keyBy('id');

        // التحقق من أن جميع المنتجات تتبع المخبز المختار
        if ($products->count() !== count($productIds) || $products->pluck('bakery_id')->unique()->count() > 1 || $products->first()->bakery_id != $bakeryId) {
            return response()->json(['message' => 'Invalid product list or products do not belong to the selected bakery.'], 400);
        }

        // 3. بدء المعاملة (Transaction) لضمان البيانات والقفل
        try {
            return DB::transaction(function () use ($validatedData, $user, $bakeryId, $deliveryDate, $products) {
                
                // ---------------------------------------------------------
                // A. القفل ومنع التزامن (Concurrency Control)
                // ---------------------------------------------------------
                // القفل السريع (لأننا أضفنا bakery_id إلى Order model)
                $conflictingOrder = Order::where('bakery_id', $bakeryId) 
                    ->where('delivery_date', $deliveryDate)
                    ->where('status', '!=', 'cancelled')
                    ->lockForUpdate() // 🔑 القفل السريع والفعال
                    ->first();

                if ($conflictingOrder) {
                    return response()->json([
                        'message' => 'This delivery time slot is already booked for this bakery. Please choose another time.'
                    ], 409); // Conflict
                }

                // ---------------------------------------------------------
                // B. حساب السعر وتجهيز البيانات
                // ---------------------------------------------------------
                $totalPrice = 0;
                $orderItemsData = [];

                foreach ($validatedData['products'] as $item) {
                    $product = $products->get($item['product_id']);
                    $subtotal = $product->price * $item['quantity'];
                    $totalPrice += $subtotal;

                    // تجهيز البيانات لجدول OrderItem
                    $orderItemsData[] = [
                        'product_id' => $product->id,      // تم إضافته لـ $fillable في OrderItem
                        'product_name' => $product->name, 
                        'bread_type' => $item['bread_type'], 
                        'bread_size' => $item['bread_size'], 
                        'quantity' => $item['quantity'],
                        'price' => $product->price,        // سعر الوحدة وقت الطلب
                    ];
                }

                // ---------------------------------------------------------
                // C. إنشاء الطلب (Order)
                // ---------------------------------------------------------
                $order = Order::create([
                    'user_id' => $user->id,
                    'bakery_id' => $bakeryId, // تم حفظه هنا الآن
                    'order_number' => 'ORD-' . strtoupper(uniqid()), 
                    'status' => 'In Progress', 
                    'delivery_date' => $deliveryDate,
                    'total_price' => $totalPrice,
                    'payment_method' => $validatedData['payment_method'],
                    'special_notes' => $validatedData['special_notes'] ?? null,
                ]);

                // ---------------------------------------------------------
                // D. إنشاء عناصر الطلب (OrderItems)
                // ---------------------------------------------------------
                // نستخدم علاقة hasMany لربط وحفظ العناصر
                $order->items()->createMany($orderItemsData);

                return response()->json([
                    'message' => 'Order submitted successfully and delivery slot reserved.',
                    'order' => $order->load('items'), // إرجاع الطلب مع عناصره
                ], 201);
            });

        } catch (\Throwable $e) {
            // يتم التراجع عن جميع التغييرات في حالة حدوث أي خطأ في قاعدة البيانات
            return response()->json([
                'message' => 'Failed to submit order. Please try again.',
                // يجب إزالة هذه السطور في بيئة الإنتاج
                'error' => $e->getMessage() 
            ], 500);
        }
    }
}
