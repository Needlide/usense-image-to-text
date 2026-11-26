import { Component, signal } from '@angular/core';
import { ImageToText } from './features/image-to-text/image-to-text';

@Component({
  imports: [ImageToText],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('usense-image-to-text');
}
