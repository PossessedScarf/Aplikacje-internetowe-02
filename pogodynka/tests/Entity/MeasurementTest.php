<?php

namespace App\Tests\Entity;

use PHPUnit\Framework\Attributes\DataProvider;
use App\Entity\Measurement;
use PHPUnit\Framework\TestCase;

class MeasurementTest extends TestCase

{
    #[DataProvider('dataGetFahrenheit')]
    public function testGetFahrenheit(string $celsius, string $expectedFahrenheit): void
    {
        $measurement = new Measurement();

        $measurement->setCelsius(ceil($celsius));
        $this->assertEquals($expectedFahrenheit, $measurement->getFahrenheit());

        $measurement->setCelsius($celsius);
        $this->assertEquals($expectedFahrenheit, $measurement->getFahrenheit());

        $measurement->setCelsius(ceil($celsius));
        $this->assertEquals($expectedFahrenheit, $measurement->getFahrenheit());
    }

    public static function dataGetFahrenheit(): array
    {
        return [
            ['0', '32'],
            ['-100', '-148'],
            ['100', '212'],
        ];
    }
}
