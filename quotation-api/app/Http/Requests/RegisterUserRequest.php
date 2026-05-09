<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class RegisterUserRequest extends FormRequest
{

    public function rules(): array
    {
        return [
            'email' => 'required|unique:users,email|email',
            'password' => ['required', 'string', Password::min(8)],
            'name' => 'required|string'
        ];
    }
}
