<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Product; 
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function signup(Request $request)
    {
        $validated = $request->validate([
            'first' => 'required|string',
            'last' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'role' => 'required|in:buyer,vendor',
        ]);

        $user = User::create([
            'first' => $validated['first'],
            'last' => $validated['last'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'User created successfully',
            'user' => $user,
            'token' => $token
        ], 201);
    }

    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        if (!$user->is_active) {
            return response()->json([
                'message' => 'Your account has been banned. Contact admin.'
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'user' => $user, 
            'token' => $token
        ]);
    }

    public function toggleStatus(Request $request, $id) {
        // Admin only check should be here or in route middleware
        $targetUser = User::find($id);
        if ($targetUser) {
            $targetUser->is_active = !$targetUser->is_active;
            $targetUser->save();
            return response()->json(['message' => 'Status updated', 'user' => $targetUser]);
        }
        return response()->json(['message' => 'User not found'], 404);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    // Get All Vendors
    public function getVendors()
    {
        // Ideally checking for admin role should be middleware or here
        // For simplicity:
        $vendors = User::where('role', 'vendor')->get()->map(function($v) {
            // Add product count
            $v->products = Product::where('user_id', $v->id)->count();
            // Rating mock
            $v->rating = 4.5; 
            return $v;
        });
        return response()->json($vendors);
    }
}
