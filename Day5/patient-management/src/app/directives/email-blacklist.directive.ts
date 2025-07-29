import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appEmailBlacklist]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: EmailBlacklistDirective, multi: true }]
})
export class EmailBlacklistDirective implements Validator {
  private blacklist = ['test@example.com'];

  validate(control: AbstractControl): ValidationErrors | null {
    return this.blacklist.includes(control.value?.toLowerCase())
      ? { blacklistedEmail: true }
      : null;
  }
}
