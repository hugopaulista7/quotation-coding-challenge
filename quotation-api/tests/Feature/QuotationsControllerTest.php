<?php

namespace Tests\Feature;

use App\Enums\CurrencyType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class QuotationsControllerTest extends TestCase
{
    use RefreshDatabase;

    public function testCreateQuotationShouldReturnSuccesfulResponse()
    {
        $this->authenticateUser();

        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'start_date' => '2026-01-01',
            'end_date' => '2026-01-31',
            'age' => '20,45'
        ];


        $res = $this->postJson('/api/quotation', $data);

        $res->assertSuccessful();
    }

    public function testCreateQuotationShouldRequireAuthentication()
    {
        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'start_date' => '2026-01-01',
            'end_date' => '2026-01-31',
            'age' => '20,45'
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertUnauthorized();
    }

    public function testCreateQuotationShouldRequireCurrencyId()
    {
        $this->authenticateUser();

        $data = [
            'start_date' => '2026-01-01',
            'end_date' => '2026-01-31',
            'age' => '20,45'
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertStatus(422);
    }
    public function testCreateQuotationShouldRequireStartDate()
    {
        $this->authenticateUser();

        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'end_date' => '2026-01-31',
            'age' => '20,45'
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertStatus(422);
    }
    public function testCreateQuotationShouldRequireEndDate()
    {
        $this->authenticateUser();

        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'start_date' => '2026-01-01',
            'age' => '20,45'
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertStatus(422);
    }

    public function testCreateQuotationShouldRequireAge()
    {
        $this->authenticateUser();

        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'start_date' => '2026-01-01',
            'end_date' => '2026-01-31',
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertStatus(422);
    }

    public function testCreateQuotationAgeShouldBeNumeric()
    {
        $this->authenticateUser();

        $data = [
            'currency_id' => CurrencyType::EUR->value,
            'start_date' => '2026-01-01',
            'end_date' => '2026-01-31',
            'age' => '29,abcd,57'
        ];


        $res = $this->postJson('/api/quotation', $data);
        $res->assertStatus(422);
    }

    private function authenticateUser(): User
    {
        $email = 'test@quotation.com';
        $password = '12345678';

        $user = User::factory()->create([
            'email' => $email,
            'password' => Hash::make($password),
            'name' => 'Test Quotation'
        ]);

        Auth::attempt([
            'email' => $email,
            'password' => $password
        ]);

        return $user;
    }
}
