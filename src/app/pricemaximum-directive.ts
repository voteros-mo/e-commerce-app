import { Directive, Input, numberAttribute } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { priceMaximumValidator } from './price-maximum.validator';

@Directive({
  selector: '[appPriceMaximum]'
})
export class PricemaximumDirective {

  @Input({
    alias: 'threshold',
    transform: numberAttribute
  }) appPriceMaximum: number | undefined;

  constructor() { }

  validate(control: AbstractControl): ValidationErrors | null {
    return this.appPriceMaximum
      ? priceMaximumValidator(this.appPriceMaximum)(control)
      : null;
  }

}
