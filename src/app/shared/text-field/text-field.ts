import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'app-text-field',
  imports: [ReactiveFormsModule],
  templateUrl: './text-field.html',
  styleUrl: './text-field.css'
})
export class TextField {
  label = input.required<string>();
  control = input.required<FormControl<string>>();
  type = input<'text' | 'date' | 'email' | 'number'>('text');

  id = `field-${nextId++}`;
}