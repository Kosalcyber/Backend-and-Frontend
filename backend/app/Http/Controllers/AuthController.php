<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    // ១. មុខងារចុះឈ្មោះ (Register)
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);
        return response()->json(["register"=> $user,"message" => "successfully"],200);
        // បង្កើត Token ភ្លាមៗបន្ទាប់ពីចុះឈ្មោះរួច
        $token = auth('api')->login($user);

        
    }

    // ២. មុខងារចូលប្រើប្រាស់ (Login)
    public function login(Request $request)
    {
        $credentials = $request->only(['email', 'password']);

        if (! $token = auth('api')->attempt($credentials)) {
            return response()->json(['error' => 'អ៊ីមែល ឬលេខកូដសម្ងាត់មិនត្រឹមត្រូវទេ'], 401);
        }

        return $this->respondWithToken($token);
    }

    // ៣. មុខងារទាញយកព័ត៌មាន User ដែលកំពុង Login (Profile)
    public function me()
    {
        return response()->json(auth('api')->user());
    }

    // ៤. មុខងារចាកចេញ (Logout)
    public function logout()
    {
        auth()->logout();

        return response()->json(['message' => 'ចាកចេញពីប្រព័ន្ធបានជោគជ័យ']);
    }

    // មុខងារជំនួយសម្រាប់រៀបចំទម្រង់ Response របស់ Token (Helper Function)
    protected function respondWithToken($token)
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth('api')->factory()->getTTL() * 60, // គិតជាវិនាទី
            'user' => auth('api')->user()
        ]);
    }
}