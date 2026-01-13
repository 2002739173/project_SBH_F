<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Bakery;
use App\Models\Product;
use App\Models\User;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class BakeryController extends Controller
{

    public function index(Request $request)
    {
        $query = Bakery::query();
        if ($request->filled('search')) {
            $searchTerm = '%' . $request->search . '%';
            $query->where('name', 'like', $searchTerm)
                ->orWhere('description', 'like', $searchTerm);
        }

        if ($request->filled('city')) {
            $query->where('city', $request->city);
        }


        if ($request->filled('price_sort') && $request->price_sort !== 'None') {

            if ($request->price_sort === 'high_rating') {
                $query->orderBy('rating_average', 'desc');
            }
        }

        $recommended = $query->clone()->where('rating_average', '>=', 4.5)->limit(3)->get();
        $allBakeries = $query->paginate(6);

        return response()->json([
            'recommended_bakeries' => $recommended,
            'all_bakeries' => $allBakeries,
        ]);
    }

    public function showProducts(Bakery $bakery)
    {
        $products = $bakery->products()->paginate(6);

        return response()->json([
            'bakery_name' => $bakery->name,
            'products' => $products
        ]);
    }

    private function getBakeryId(Request $request)
    {

        return $request->user()->bakery_id;
    }


    public function createBakery(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'user_id' => 'required|numeric',
            'description' => 'nullable|string',
            'city' => 'required|string|max:100',
            'image_url' => 'nullable|url',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
        ]);


        $bakery = Bakery::create($validated);

        // ملاحظة: لم نعد نحدث 'bakery_id' في جدول users لأن المستخدم يملك عدة مخابز الآن
        return response()->json([
            'message' => 'Bakery created successfully for this owner.',
            'bakery' => $bakery
        ], 201);
    }

    /**
     * تحديث بيانات مخبز معين يملكه المستخدم الحالي.
     * نمرر id المخبز في الرابط.
     */
    public function updateBakery(Request $request, $id)
    {
        // 1. البحث عن المخبز بالـ ID فقط (لأن الآدمن له سلطة على الجميع)
        $bakery = Bakery::find($id);

        if (!$bakery) {
            return response()->json(['message' => 'Bakery not found.'], 404);
        }

        // 2. التحقق من البيانات
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
            'user_id' => 'sometimes|exists:users,id', // السماح بتغيير صاحب المخبز (نقل الملكية)
            'city' => 'sometimes|string|max:100',
            'image_url' => 'sometimes|nullable|url',
            'latitude' => 'sometimes|numeric',
            'longitude' => 'sometimes|numeric',
        ]);

        // 3. التحديث
        $bakery->update($validated);

        return response()->json([
            'message' => 'Bakery updated successfully.',
            'bakery' => $bakery
        ]);
    }

    /**
     * حذف المخبز بواسطة الآدمن.
     */
    public function deleteBakery(Request $request, $id)
    {
        // البحث عن المخبز بالـ ID
        $bakery = Bakery::find($id);

        if (!$bakery) {
            return response()->json(['message' => 'Bakery not found.'], 404);
        }

        DB::transaction(function () use ($bakery) {
            // حذف كافة المنتجات التابعة لهذا المخبز أولاً
            Product::where('bakery_id', $bakery->id)->delete();

            // حذف المخبز نفسه
            $bakery->delete();
        });

        return response()->json([
            'message' => 'Bakery and all its products deleted successfully by Admin.'
        ], 200);
    }

    public function getAllBakeries(Request $request)
    {

        $query = Bakery::query();


        if ($request->boolean('with_products')) {
            $query->with('products');
        }

        if ($request->boolean('with_reviews')) {
            $query->with('reviews');
        }

        $bakeries = $query->orderBy('name', 'asc')->paginate(15);

        return response()->json([
            'message' => 'All bakeries retrieved successfully for admin use.',
            'bakeries' => $bakeries
        ]);
    }

    private function getBakeryOwnerId(Request $request)

    {

        return $request->user()->bakery_id ?? 1;
    }

    public function getBakeryProducts(Request $request)
    {


        $bakery = Bakery::where('user_id', $request->user()->id)->first();


        if (!$bakery) {
            return response()->json([
                'message' => 'هذا المستخدم ليس لديه مخبز مرتبط به.'
            ], 403);
        }


        $products = Product::where('bakery_id', $bakery->id)
            ->withCount('reviews')
            ->get();

        return response()->json([
            'message' => 'تم جلب المنتجات بنجاح.',
            'bakery_name' => $bakery->name,
            'products' => $products
        ], 200);
    }

    public function getBakeryById($id)
    {

        $bakery = Bakery::with(['products'])->find($id);

        if (!$bakery) {
            return response()->json([
                'message' => 'المخبز غير موجود'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $bakery
        ], 200);
    }

public function getUserBakeries($userId)
{
    $user = User::find($userId);

    if (!$user) {
        return response()->json(['message' => 'User not found'], 404);
    }

    $bakeries = $user->bakeries()->latest()->get();

    return response()->json([
        'user_id' => $user->id,
        'user_name' => $user->name,
        'bakeries' => $bakeries
    ]);
}


    public function addProduct(Request $request)
    {
        $validated = $request->validate([
            'bakery_id'   => 'required|exists:bakeries,id',
            'name'        => 'required|string|max:255',
            'price'       => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'image_url'   => 'nullable|url',
        ]);

        $product = Product::create($validated);

        return response()->json([
            'message' => 'تم إضافة المنتج بنجاح.',
            'product' => $product
        ], 201);
    }


    public function updateProduct(Request $request, $id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json(['message' => 'المنتج غير موجود.'], 404);
        }

        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'price'       => 'sometimes|numeric|min:0',
            'description' => 'sometimes|nullable|string',
            'image_url'   => 'sometimes|nullable|url',
        ]);

        $product->update($validated);

        return response()->json([
            'message' => 'تم تحديث المنتج بنجاح.',
            'product' => $product
        ]);
    }


    public function deleteProduct($id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json(['message' => 'المنتج غير موجود.'], 404);
        }

        $product->delete();

        return response()->json([
            'message' => 'تم حذف المنتج بنجاح.'
        ], 200);
    }

    public function getReviewsByBakery($id)
    {

        $bakery = Bakery::find($id);

        if (!$bakery) {
            return response()->json(['message' => 'Bakery not found.'], 404);
        }



        $reviews = \App\Models\Review::where('bakery_id', $id)
            ->with(['user', 'order'])
            ->latest()
            ->get();

        return response()->json([
            'bakery_name' => $bakery->name,
            'reviews' => $reviews
        ], 200);
    }

    public function getProductById($id)
    {

        $product = Product::with(['bakery', 'reviews.user'])->find($id);


        if (!$product) {
            return response()->json([
                'status' => 'error',
                'message' => 'المنتج غير موجود.'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $product
        ], 200);
    }
}
