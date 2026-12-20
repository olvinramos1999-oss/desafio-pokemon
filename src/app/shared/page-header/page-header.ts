// shared/page-header/page-header.ts
import { Component, inject, input } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css'
})
export class PageHeader {
  private location = inject(Location);
  private router = inject(Router);

  title = input.required<string>();
  subtitle = input('');
  backLink = input<string | null>(null);

  goBack() {
    const link = this.backLink();
    if (link) {
      this.router.navigateByUrl(link);
    } else {
      this.location.back();
    }
  }
}