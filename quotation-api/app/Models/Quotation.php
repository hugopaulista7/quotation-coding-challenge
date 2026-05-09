<?php

namespace App\Models;

use App\Enums\CurrencyType;
use Illuminate\Database\Eloquent\Concerns\HasTimestamps;
use Illuminate\Database\Eloquent\Model;

class Quotation extends Model
{
    use HasTimestamps;


    protected const FIXED_RATE = 3;


    // edge cases: < 18  && > 70 -> using mininum value for ages below 30 inclusive and maximum for ages above 70
    protected const LOADS_BY_AGE = [
        30 => 0.6,
        40 => 0.7,
        50 => 0.8,
        60 => 0.9,
        70 => 1,
    ];


    protected $fillable = [
        'currency_id',
        'total',
        'user_id'
    ];


    public function user()
    {
        return $this->belongsTo(User::class);
    }


    public static function createFromAges(array $ages, int $tripLength, CurrencyType $currency, User $user)
    {
        $total = 0;
        foreach ($ages as $age) {
            $total += self::FIXED_RATE * self::getAgeLoad($age) * $tripLength;
        }

        $total = round($total, 2);

        $quotation = new Quotation([
            'total' => $total,
            'currency_id' => $currency,
            'user_id' => $user->id
        ]);
        $quotation->save();

        return $quotation;
    }


    private static function getAgeLoad(int $age)
    {
        foreach (self::LOADS_BY_AGE as $key => $load) {
            if ($age <= $key) {
                return $load;
            }
        }

        return 1;
    }
}
