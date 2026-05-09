<?php

namespace App\Enums;

enum CurrencyType: string
{
    case EUR = 'EUR';
    case GBP = 'GBP';
    case USD = 'USD';


    public static function getValues(): array
    {
        return array_column(self::cases(), 'value');
    }
}
