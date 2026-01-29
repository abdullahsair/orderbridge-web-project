<?php

namespace App\Http\Controllers;

use App\Models\Quotation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class QuotationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'admin') {
            return response()->json(Quotation::all());
        } else {
             // Vendors should see relevant quotes (maybe by category? or all public ones?)
             // Buyers see their own.
             
             if ($user->role === 'buyer') {
                 return response()->json(Quotation::where('user_id', $user->id)->get());
             }
             
             // Vendor: For now let them see ALL because B2B usually means open quotes?
             // Or maybe filter later. Let's return ALL for Vendors to bid.
             return response()->json(Quotation::all());
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company' => 'required|string',
            'email' => 'required|email',
            'category' => 'required|string',
            'quantity' => 'required|integer',
            'tier' => 'required|string',
            'details' => 'nullable|string',
            'file' => 'nullable|file|max:5120', // Max 5MB
        ]);

        $path = null;
        if ($request->hasFile('file')) {
            $path = $request->file('file')->store('quotations', 'public');
        }
        
        $user = $request->user();

        $quotation = Quotation::create([
            'company' => $validated['company'],
            'email' => $validated['email'],
            'category' => $validated['category'],
            'quantity' => $validated['quantity'],
            'tier' => $validated['tier'],
            'details' => $validated['details'],
            'file_path' => $path,
            'user_id' => $user ? $user->id : null,
        ]);
        return response()->json($quotation, 201);
    }

    public function update(Request $request, $id)
    {
        $quotation = Quotation::find($id);
        if (!$quotation) {
            return response()->json(['message' => 'Quotation not found'], 404);
        }

        // Logic: Who can update? Vendor can make offer. Admin can manage.
        // Maybe check user role here if needed.

        $validated = $request->validate([
            'vendor_offer' => 'required|numeric',
        ]);

        $quotation->update([
            'vendor_offer' => $validated['vendor_offer'],
            'status' => 'offered'
        ]);

        return response()->json($quotation);
    }

    public function destroy(Request $request, $id)
    {
        $quotation = Quotation::find($id);
        if ($quotation) {
            // Check ownership
             $user = $request->user();
             if ($user->role !== 'admin' && $quotation->user_id !== $user->id) {
                 return response()->json(['message' => 'Unauthorized'], 403);
             }
            
            $quotation->delete();
            return response()->json(['message' => 'Quotation deleted']);
        }
        return response()->json(['message' => 'Quotation not found'], 404);
    }

    public function search($key)
    {
        return response()->json(
            Quotation::where('company', 'Like', "%$key%")
                     ->orWhere('email', 'Like', "%$key%")
                     ->get()
        );
    }
}
