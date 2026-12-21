import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const DUI_PATTERN = /^\d{8}-\d$/;
export const DNI_PATTERN = /^\d{12}\d$/

export const notFutureDate: ValidatorFn = (c: AbstractControl): ValidationErrors | null => {
  if (!c.value) return null;
  const today = new Date().toISOString().slice(0, 10);
  return c.value > today ? { futureDate: true } : null;
};