<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    // List orders (Filtered by Role)
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'admin') {
            // Admin sees all
            $orders = Order::with('items')->orderBy('created_at', 'desc')->get();
        } elseif ($user->role === 'vendor') {
             // Vendor sees orders containing their products
             // This is complex because an order might have items from multiple vendors.
             // For simplicity in this iteration: Vendor sees orders where they have AT LEAST one product.
             // Ideally, we should filter items.
             
             $orders = Order::whereHas('items', function($query) use ($user) {
                 $query->whereIn('product_id', function($sub) use ($user) {
                     $sub->select('id')->from('products')->where('user_id', $user->id);
                 });
             })->with(['items' => function($query) use ($user) {
                 // Filter items to only show those belonging to this vendor
                 $query->whereIn('product_id', function($sub) use ($user) {
                     $sub->select('id')->from('products')->where('user_id', $user->id);
                 });
             }])->orderBy('created_at', 'desc')->get();

             // Recalculate total for vendor view to show ONLY their revenue
             $orders->transform(function ($order) {
                 $order->total = $order->items->sum('total');
                 return $order;
             });
             
        } else {
            // Buyer sees their own orders
            $orders = Order::where('user_id', $user->id)->with('items')->orderBy('created_at', 'desc')->get();
        }

        return response()->json($orders);
    }

    // Place a new Order
    public function store(Request $request)
    {
        $validated = $request->validate([
            'items' => 'required|array',
            'customer_name' => 'required|string',
            'customer_email' => 'required|email',
            'customer_phone' => 'required|string',
            'shipping_address' => 'required|string',
            'billing_address' => 'required|string',
            'payment_method' => 'required|string',
            'total' => 'required|numeric',
        ]);

        try {
            DB::beginTransaction();

            // 1. Validate Stock First (Fail Fast)
            foreach ($validated['items'] as $item) {
                $product = Product::find($item['id']);
                if (!$product) {
                    throw new \Exception("Product '{$item['title']}' not found.");
                }
                if ($product->stock < $item['qty']) {
                    throw new \Exception("Insufficient stock for '{$product->title}'. Available: {$product->stock}");
                }
            }

            $orderId = 'ORD-' . strtoupper(uniqid());
            $user = Auth::guard('sanctum')->user(); // Get user if logged in

            $order = Order::create([
                'order_number' => $orderId,
                'customer_name' => $validated['customer_name'],
                'customer_email' => $validated['customer_email'],
                'customer_phone' => $validated['customer_phone'],
                'shipping_address' => $validated['shipping_address'],
                'billing_address' => $validated['billing_address'],
                'payment_method' => $validated['payment_method'],
                'total' => $validated['total'],
                'status' => 'placed',
                'user_id' => $user ? $user->id : null, // Link to user if auth
            ]);

            foreach ($validated['items'] as $item) {
                $product = Product::find($item['id']); // Refetch to lock if needed, or use previous fetch if optimized
                
                // Decrement Stock
                $product->decrement('stock', $item['qty']);

                DB::table('order_items')->insert([
                    'order_id' => $order->id,
                    'product_id' => $item['id'],
                    'product_name' => $item['title'],
                    'quantity' => $item['qty'],
                    'price' => $item['price'],
                    'total' => $item['price'] * $item['qty'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();

            return response()->json(['message' => 'Order placed successfully', 'order_id' => $orderId], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            // Return 422 for validation errors, 500 for others?
            // Let's stick to 400 or 422 for "Insufficient stock"
            $code = str_contains($e->getMessage(), 'Insufficient stock') ? 422 : 500;
            return response()->json(['message' => 'Failed to place order', 'error' => $e->getMessage()], $code);
        }
    }

    // Update Order Status (Ship/Cancel)
    public function update(Request $request, $id)
    {
        $order = Order::find($id);
        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        $validated = $request->validate([
            'status' => 'required|in:shipped,cancelled,delivered,processing'
        ]);

        // Authorization: Admin or Vendor who owns items in the order
        $user = $request->user();
        if ($user->role !== 'admin') {
            // Check if vendor has items in this order
            $hasItems = DB::table('order_items')
                ->join('products', 'order_items.product_id', '=', 'products.id')
                ->where('order_items.order_id', $order->id)
                ->where('products.user_id', $user->id)
                ->exists();

            if (!$hasItems) {
                return response()->json(['message' => 'Unauthorized'], 403);
            }
        }

        $order->status = $validated['status'];
        $order->save();

        return response()->json(['message' => 'Order status updated', 'order' => $order]);
    }
}
