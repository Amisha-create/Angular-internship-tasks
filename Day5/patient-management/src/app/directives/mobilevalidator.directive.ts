import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appMobileValidator]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: MobileValidatorDirective, multi: true }]
})
export class MobileValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    const valid = /^[6-9]\d{9}$/.test(value);
    return valid ? null : { invalidMobile: true };
  }
}
