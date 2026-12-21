import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileStore } from '../../core/services/profile.store';

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.html',
  styleUrl: './user-menu.css',
})
export class UserMenu {
  readonly store = inject(ProfileStore);
  private router = inject(Router);
  private host = inject(ElementRef<HTMLElement>);

  open = signal(false);

  firstName = computed(() => this.store.profile()?.name.trim().split(' ')[0] ?? '');

  toggle() {
    this.open.update(v => !v);
  }

  async reset() {
    this.open.set(false);
    this.store.reset();


    await this.router.navigateByUrl('/', { skipLocationChange: true });
    this.router.navigate(['/profile']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.open.set(false);
  }
}