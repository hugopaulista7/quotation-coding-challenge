<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class NumberList implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $numberList = $this->getValuesAsArray($value);

        if (!$this->allIsNumeric($numberList)) {
            $fail('All ages must be numbers');
        }
    }


    private function getValuesAsArray(string $str)
    {
        $values = explode(',', $str);
        return array_map(function ($item) {
            return trim($item);
        }, $values);
    }

    private function allIsNumeric(array $list): bool
    {
        foreach ($list as $item) {
            if (!is_numeric($item)) {
                return false;
            }
        }

        return true;
    }
}
