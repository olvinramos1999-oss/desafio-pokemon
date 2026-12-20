import { Component, computed, output, signal } from '@angular/core';
import { Card } from '../../../shared/card/card';

@Component({
  imports: [Card],
  selector: 'app-profile-image',
  styleUrl: './profile-image.css',
  templateUrl: './profile-image.html',
})
export class ProfileImage {
  imageChange = output<File | null>();

  preview = signal<string | null>(null);
  fileName = signal('');

  fileBase = computed(() => {
    const name = this.fileName();
    return name.slice(0, Math.max(0, name.length - 8));
  });

  fileEnd = computed(() => this.fileName().slice(-8));

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.preview.set(URL.createObjectURL(file));
    this.fileName.set(file.name);
    this.imageChange.emit(file);
  }

  remove() {
    const url = this.preview();
    if (url) URL.revokeObjectURL(url);
    this.preview.set(null);
    this.fileName.set('');
    this.imageChange.emit(null);
  }
}
