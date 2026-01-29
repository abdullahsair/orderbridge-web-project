<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index()
    {
        return response()->json(Contact::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'message' => 'nullable|string',
        ]);

        $contact = Contact::create($validated);
        return response()->json($contact, 201);
    }

    public function destroy($id)
    {
        $contact = Contact::find($id);
        if ($contact) {
            $contact->delete();
            return response()->json(['message' => 'Contact deleted']);
        }
        return response()->json(['message' => 'Contact not found'], 404);
    }

    public function search($key)
    {
        return response()->json(
            Contact::where('name', 'Like', "%$key%")
                   ->orWhere('email', 'Like', "%$key%")
                   ->get()
        );
    }
}
