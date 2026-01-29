<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProductController extends Controller
{
    // List all products
    public function index(Request $request)
    {
        $query = Product::query();

        // Filter for Vendor Dashboard (My Products)
        if ($request->has('my_products') && $request->user()) {
            $query->where('user_id', $request->user()->id);
        } else {
            // Public View: Only Approved
            // Admin View: All (if we had specificadmin param, but current AdminDashboard logic just fetches all)
            // Let's rely on role query param or assume public index is filtered
            
            // Note: AdminDashboard might call this without my_products. 
            // We need a way for Admin to see all.
            // Let's assume Admin sends a param 'all=true' or checks role
             if ($request->user() && $request->user()->role === 'admin') {
                 // Show all
             } else {
                 $query->where('is_approved', true);
             }
        }

        $products = $query->get()->map(function ($product) {
            $product->image = $product->image_path ? url('storage/' . $product->image_path) : null;
            return $product;
        });

        return response()->json($products);
    }

    // Create a new product (Vendor only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'image' => 'nullable|image|max:2048', // Max 2MB
        ]);

        $path = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
        }

        $user = $request->user(); // Vendor

        $product = Product::create([
            'title' => $validated['title'],
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'image_path' => $path,
            'user_id' => $user ? $user->id : null, // Link to Vendor
        ]);

        $product->image = $path ? url('storage/' . $path) : null;
        return response()->json($product, 201);
    }

    // Get single product
    public function show($id)
    {
        $product = Product::find($id);
        if ($product) {
            $product->image = $product->image_path ? url('storage/' . $product->image_path) : null;
            return response()->json($product);
        }
        return response()->json(['message' => 'Product not found'], 404);
    }

    // Update product (Vendor/Admin)
    public function update(Request $request, $id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $user = $request->user();
        if ($user->role !== 'admin' && $product->user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'image' => 'nullable|image|max:2048',
        ]);

        $product->title = $validated['title'];
        $product->price = $validated['price'];
        $product->stock = $validated['stock'];

        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($product->image_path && \Illuminate\Support\Facades\Storage::disk('public')->exists($product->image_path)) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($product->image_path);
            }
            $product->image_path = $request->file('image')->store('products', 'public');
        }

        $product->save();
        $product->image = $product->image_path ? url('storage/' . $product->image_path) : null;

        return response()->json($product);
    }

    public function approve(Request $request, $id) {
        // Authorization handled in route middleware or here
        // Assuming admin middleware on route
        $product = Product::find($id);
        if ($product) {
            $product->is_approved = true;
            $product->save();
             return response()->json(['message' => 'Product approved', 'product' => $product]);
        }
        return response()->json(['message' => 'Product not found'], 404);
    }

    // Delete a product (Vendor owns it or Admin)
    public function destroy(Request $request, $id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $user = $request->user();

        // Check ownership if not admin
        if ($user && $user->role !== 'admin' && $product->user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $product->delete();
        return response()->json(['message' => 'Product deleted']);
    }

    // Search products
    public function search($key)
    {
        $products = Product::where('title', 'Like', "%$key%")
                        ->where('is_approved', true) // Only approved
                        ->get()->map(function ($product) {
            $product->image = $product->image_path ? url('storage/' . $product->image_path) : null;
            return $product;
        });
        return response()->json($products);
    }
}
