<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\BakeryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\RecommendationController;




/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
});
//-------------------------------Customer--------------------------------------
Route::middleware(['auth:sanctum', 'customer'])->prefix('customer')->group(function () {
    Route::get('/bakeries', [BakeryController::class, 'index']); // عرض وفلترة المخابز
    Route::get('/bakeries/{bakery}/products', [BakeryController::class, 'showProducts']); // عرض منتجات مخبز معين
    Route::post('/orders', [OrderController::class, 'store']); // لإنشاء طلب جديد
    Route::get('/orders', [OrderController::class, 'index']); // لعرض الطلبات 
    Route::put('/orders/{order}/cancel', [OrderController::class, 'cancel']); // لإلغاء الطلب
    Route::post('/orders/{order}/review', [ReviewController::class, 'store']); // لإضافة تقييم لطلب
    Route::get('/', [FavoriteController::class, 'index']); // عرض المفضلة   
    Route::post('/products/{product}/toggle', [FavoriteController::class, 'toggleFavorite']); // إضافة/إزالة من المفضلة
    Route::post('/order/submit', [OrderController::class, 'submitOrder']);
    Route::get('/review/{id}', [BakeryController::class, 'getReviewsByBakery']);
    Route::post('recommendations', [RecommendationController::class, 'forwardToFastAPI']);
    Route::get('recommendation-data', [RecommendationController::class, 'getRecommendationData']);
   
});

//---------------------------Bakery_owner----------------------------------------------
Route::middleware(['auth:sanctum', 'bakery.owner'])->prefix('dashboard')->group(function () {
    // إدارة الطلبات (Order Management)
    Route::get('/orders', [DashboardController::class, 'getOrders']);
    Route::get('/orders/{order}', [DashboardController::class, 'getOrderDetail']); // عرض التفاصيل
    Route::put('/orders/{order}/status', [DashboardController::class, 'updateOrderStatus']); // تحديث الحالة
    // إدارة الحجوزات (Booking Management)
    // Route::get('/bookings', [DashboardController::class, 'getBookings']);
    // Route::put('/bookings/{booking}/status', [DashboardController::class, 'updateBookingStatus']); // تأكيد/رفض
    // Route::put('/bookings/{bookingId}/date', [DashboardController::class, 'editBookingDate']); // تعديل التاريخ والوقت
    Route::post('/products', [BakeryController::class, 'addProduct']);
    Route::put('/products/{id}', [BakeryController::class, 'updateProduct']);
    Route::delete('/products/{id}', [BakeryController::class, 'deleteProduct']);
    Route::get('/product', [BakeryController::class, 'getBakeryProducts']);
    Route::get('/product/{id}', [BakeryController::class, 'getProductById']);
    Route::get('/bakeries/{userId}',[BakeryController::class,'getUserBakeries']);
    Route::delete('/orders/{order}', [OrderController::class, 'deleteOrder']); 
    
});

//------------------------------Admin--------------------------------------------
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::post('/register-bakery-owner', [AuthController::class, 'registerBakeryOwner']);
    // إدارة المستخدمين (User Management)
    Route::get('/users', [AdminController::class, 'getUsers']);
    Route::put('/users/{user}/block', [AdminController::class, 'toggleBlock']); // حظر/إلغاء حظر
    // الإشراف على الطلبات (Order Management)
    Route::get('/orders', [AdminController::class, 'getGlobalOrders']);
    // إدارة الإعلانات (Advertisement)
    Route::post('/advertisements', [AdvertisementController::class, 'store']); // Push Advertisment
    Route::get('/bakery', [BakeryController::class, 'getAllBakeries']);
    Route::post('/bakery', [BakeryController::class, 'createBakery']);
    Route::put('/bakery/{id}', [BakeryController::class, 'updateBakery']);
    Route::delete('/bakery/{id}', [BakeryController::class, 'deleteBakery']);
    //Route::get('/get/review/{id}', [ReviewController::class, 'getBakeryReviews']);
    Route::get('/bakery-owners', [AdminController::class, 'getBakeryOwners']);
    Route::get('/bakeries/{id}', [BakeryController::class, 'getBakeryById']);

});


//  مسار الإعلان النشط (عام - يظهر كـ Ad Pop-up)
Route::get('/advertisement/active', [AdvertisementController::class, 'getActiveAd']);
