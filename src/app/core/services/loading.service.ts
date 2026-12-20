import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly message = signal<string | null>(null);

  private readonly minVisibleMs = 800;
  private shownAt = 0;
  private hideTimer?: ReturnType<typeof setTimeout>;

  show(message: string) {
    clearTimeout(this.hideTimer);
    this.shownAt = Date.now();
    this.message.set(message);
  }

  hide() {
    const remaining = this.minVisibleMs - (Date.now() - this.shownAt);
    this.hideTimer = setTimeout(() => this.message.set(null), Math.max(0, remaining));
  }
}