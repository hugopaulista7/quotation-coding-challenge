<?php

namespace App\Http\Controllers\Api;

use App\Enums\CurrencyType;
use App\Http\Controllers\Controller;
use App\Http\Requests\CreateQuotationRequest;
use App\Http\Resources\QuotationResource;
use App\Models\Quotation;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

class QuotationsController extends Controller
{
    public function createQuotation(CreateQuotationRequest $request)
    {
        $tripLength = $this->getTripLengthWithDaysInclusive($request->input('start_date'), $request->input('end_date'));
        $ages = $request->input('age');
        $currency = $request->input('currency_id');

        $user = Auth::user();

        $quotation = Quotation::createFromAges($ages, $tripLength, CurrencyType::from($currency), $user);

        return response()->json([
            'quotation' => new QuotationResource($quotation)
        ]);
    }

    private function getTripLengthWithDaysInclusive(string $start, string $end)
    {
        if (!$start || !$end) {
            return null;
        }
        $startDate = Carbon::parse($start)->startOf('day');
        $endDate = Carbon::parse($end)->startOf('day');

        return $startDate->diffInDays($endDate) + 1;
    }
}
