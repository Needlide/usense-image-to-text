import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-image-preview',
  styleUrl: './image-preview.css',
  templateUrl: './image-preview.html',
})
export class ImagePreview {
  readonly src = input.required<string>();
  readonly alt = input('Preview of the selected image');
}
