import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingOverlay } from './shared/loading-overlay/loading-overlay';

@Component({
  imports: [RouterOutlet,LoadingOverlay],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('desafio-pokemon');
}
