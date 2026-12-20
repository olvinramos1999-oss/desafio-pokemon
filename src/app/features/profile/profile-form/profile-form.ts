import { Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextField } from '../../../shared/text-field/text-field';
import { ChipsField } from '../../../shared/chip-field/chips-field';
import { ProfileData } from '../modules/profile.module';

@Component({
  imports: [ReactiveFormsModule,TextField,ChipsField],
  selector: 'app-profile-form',
  styleUrl: './profile-form.css',
  templateUrl: './profile-form.html',
})
export class ProfileForm {

  private fb = inject(NonNullableFormBuilder);

  submitted = output<ProfileData>();

  hobbyOptions = ['Jugar Fútbol', 'Leer', 'Videojuegos', 'Cocinar', 'Música', 'Viajar'];

  form = this.fb.group({
    name: ['', Validators.required],
    hobby: [[] as string[]],
    birthday: ['', Validators.required],
    document: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
