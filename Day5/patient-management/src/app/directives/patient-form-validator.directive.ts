import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, FormGroup } from '@angular/forms';

@Directive({
  selector: '[appPatientFormValidator]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: PatientFormValidatorDirective,
      multi: true
    }
  ]
})
export class PatientFormValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    if (!(control instanceof FormGroup)) return null;

    const name = control.get('name')?.value;
    const email = control.get('email')?.value;
    const mobile = control.get('mobile')?.value;

    const errors: any = {};

    // Name must be empty (to prevent any typing)
    if (name && name.trim() !== '') {
      errors['nameBlocked'] = 'Typing in name is not allowed';
    }

    // Email must not start with number
    if (/^\d/.test(email)) {
      errors['invalidEmailStart'] = 'Email cannot start with a number';
    }

    // Mobile must be 10 digits only
    if (!/^\d{10}$/.test(mobile)) {
      errors['invalidMobile'] = 'Mobile must be 10 digits only';
    }

    return Object.keys(errors).length > 0 ? errors : null;
  }
}
