<?php

namespace App\Http\Requests;

use App\Enums\CurrencyType;
use App\Rules\NumberList;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Override;

class CreateQuotationRequest extends FormRequest
{

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'currency_id' => ['required', 'string', Rule::enum(CurrencyType::class)],
            'start_date' => ['required', Rule::date()->format('Y-m-d')],
            'end_date' => ['required', Rule::date()->format('Y-m-d'), 'after_or_equal:start_date'],
            'age' => ['required', 'string', new NumberList]
        ];
    }

    protected function passedValidation()
    {
        $agesArray = explode(',', $this->age);
        $ages = array_map(function ($item) {
            return (int) $item;
        }, $agesArray);
        $this->merge(['age' => $ages]);
    }
}
