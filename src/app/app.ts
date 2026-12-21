import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingOverlay } from './shared/loading-overlay/loading-overlay';
import { UserMenu } from './shared/user-menu/user-menu';

@Component({
  imports: [RouterOutlet,LoadingOverlay,UserMenu],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('desafio-pokemon');
}
