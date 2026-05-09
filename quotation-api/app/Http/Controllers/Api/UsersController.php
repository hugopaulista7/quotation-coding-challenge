<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class UsersController extends Controller
{

    public function register(RegisterUserRequest $request)
    {
        $userData = $request->validated();
        $user = User::create($userData);


        return response()->json([
            'success' => true
        ]);
    }


    public function login(LoginRequest $request)
    {
        $email = $request->input('email');
        $password = $request->input('password');
        if (!Auth::attempt(['email' => $email, 'password' => $password])) {
            return response()->json(['message' => 'Invalid email or password'], 401);
        }

        $user = Auth::user();

        $tokenString = $email . $user->name . str()->random();

        $token = $user->createToken($tokenString)->plainTextToken;

        return response()->json([
            'authToken' => $token,
            'user' => new UserResource($user)
        ]);
    }
}
