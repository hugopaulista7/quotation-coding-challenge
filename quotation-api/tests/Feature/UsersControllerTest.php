<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UsersControllerTest extends TestCase
{

    use RefreshDatabase;

    public function testRegisterReturnsSuccesfulResponse()
    {
        $email = 'test@quotation.com';
        $name = 'Test Quotation User';
        $password = '12345678';

        $data = [
            'email' => $email,
            'name' => $name,
            'password' => $password
        ];

        $res = $this->postJson('/api/register', $data);

        $res->assertSuccessful();
    }


    public function testLoginReturnsSuccessfulResponse()
    {
        $email = 'test@quotation.com';
        $password = '12345678';

        $user = User::factory()->create([
            'email' => $email,
            'password' => Hash::make($password),
            'name' => 'Test Quotation'
        ]);

        $data = [
            'email' => $email,
            'password' => $password
        ];


        $res = $this->postJson('/api/login', $data);

        $res->assertSuccessful();
    }
}
