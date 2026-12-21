import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'app-chips-field',
  imports: [ReactiveFormsModule],
  templateUrl: './chips-field.html',
  styleUrl: './chips-field.css'
})
export class ChipsField {
  label = input.required<string>();
  control = input.required<FormControl<string[]>>();
  options = input<string[]>([]);

  id = `chips-${nextId++}`;
  query = signal('');
  open = signal(false);

  values() {
    return this.control().value;
  }

  filtered() {
    const q = this.query().trim().toLowerCase();
    return this.options().filter(
      opt => !this.isSelected(opt) && opt.toLowerCase().includes(q)
    );
  }

  canAddCustom() {
    const q = this.query().trim().toLowerCase();
    return !!q && !this.isSelected(q) &&
      !this.options().some(opt => opt.toLowerCase() === q);
  }

  add(value: string) {
    const v = value.trim();
    if (v && !this.isSelected(v)) {
      this.control().setValue([...this.values(), v]);
      this.control().markAsDirty();
    }
    this.query.set('');
  }

  remove(value: string) {
    this.control().setValue(this.values().filter(v => v !== value));
    this.control().markAsTouched();
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();              
      this.add(this.query());
    } else if (event.key === 'Backspace' && !this.query() && this.values().length) {
      this.remove(this.values().at(-1)!); 
    } else if (event.key === 'Escape') {
      this.open.set(false);
    }
  }

  onBlur() {
    this.open.set(false);
    this.control().markAsTouched();
  }

  private isSelected(value: string) {
    return this.values().some(v => v.toLowerCase() === value.toLowerCase());
  }
}