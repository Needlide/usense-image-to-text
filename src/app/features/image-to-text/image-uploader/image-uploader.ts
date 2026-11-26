import { Component, input, output, signal } from '@angular/core';
import { validateImageFile } from '../validation/file-validation';

@Component({
  imports: [],
  selector: 'app-image-uploader',
  styleUrl: './image-uploader.css',
  templateUrl: './image-uploader.html',
})
export class ImageUploader {
  readonly disabled = input(false);
  readonly fileSelected = output<File>();

  protected readonly error = signal<string | null>(null);

  protected onFileChange(event: Event): void {
    const element = event.target as HTMLInputElement;
    const file = element.files?.[0];
    element.value = '';
    if (!file) return;

    const error = validateImageFile(file);
    this.error.set(error);
    if (!error) {
      this.fileSelected.emit(file);
    }
  }
}
