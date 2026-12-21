import { Component, effect, inject, output, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextField } from '../../../shared/text-field/text-field';
import { ChipsField } from '../../../shared/chip-field/chips-field';
import { ProfileStore } from '../../../core/services/profile.store';
import { calculateAge, ADULT_AGE } from '../../../core/utils/age';
import { DNI_PATTERN, DUI_PATTERN, notFutureDate } from '../../../core/validators/profile.validators';
import { ProfileData } from '../../../core/models/profile.module';
import { audit } from 'rxjs';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule, TextField, ChipsField],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css',
})
export class ProfileForm {
  private store = inject(ProfileStore);
  private fb = inject(NonNullableFormBuilder);

  patternError = signal<string>('');

  submitted = output<ProfileData>();

  hobbyOptions = ['Jugar Fútbol', 'Leer', 'Videojuegos', 'Cocinar', 'Música', 'Viajar'];
  today = new Date().toISOString().slice(0, 10);

  form = this.fb.group({
    name: [this.store.profile()?.name ?? '', Validators.required],
    hobby: [this.store.profile()?.hobby ?? ([] as string[])],
    birthday: [this.store.profile()?.birthday ?? '', [Validators.required, notFutureDate]],
    document: [this.store.profile()?.document ?? '', Validators.required],
  });

  private birthday = toSignal(this.form.controls.birthday.valueChanges, {
    initialValue: this.form.controls.birthday.value,
  });

  age = computed(() => calculateAge(this.birthday()));
  isAdult = computed(() => (this.age() ?? 0) >= ADULT_AGE);
  hasBirthday = computed(() => this.age() !== null);

  documentLabel = computed(() =>
    !this.hasBirthday() ? 'Documento*' : this.isAdult() ? 'DUI*' : 'DNI*'
  );

  constructor() {
    let previous: boolean | null = null;

    effect(() => {
      const adult = this.isAdult(); 
      const doc = this.form.controls.document;

     this.patternError.set(
      adult ? 'Formato de DUI: 01234567-8' : 'Formato de DNI: 0703199904681'
    );
      
      doc.setValidators(
        adult ? [Validators.required, Validators.pattern(DUI_PATTERN)] : [Validators.required, Validators.pattern(DNI_PATTERN)]
      );

      if (previous !== null && previous !== adult) {
        doc.reset('');
      }
      doc.updateValueAndValidity();
      previous = adult;
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}