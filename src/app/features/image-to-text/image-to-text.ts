import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ImagePreview } from './image-preview/image-preview';
import { ImageUploader } from './image-uploader/image-uploader';
import { Ocr } from './ocr/ocr';
import { OcrError, OcrStatus } from './ocr/ocr.models';
import { TextResult } from './text-result/text-result';

@Component({
  imports: [ImagePreview, ImageUploader, TextResult],
  selector: 'app-image-to-text',
  styleUrl: './image-to-text.css',
  templateUrl: './image-to-text.html',
})
export class ImageToText {
  private readonly ocr = inject(Ocr);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly file = signal<File | null>(null);
  protected readonly previewUrl = signal<string | null>(null);
  protected readonly status = signal<OcrStatus>('idle');
  protected readonly text = signal('');
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly isLoading = computed(() => this.status() === 'loading');

  constructor() {
    this.destroyRef.onDestroy(() => this.revokePreview());
  }

  protected onFileSelected(file: File): void {
    this.revokePreview();
    this.file.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.text.set('');
    this.errorMessage.set(null);
    this.status.set('idle');
  }

  protected extract(): void {
    const file = this.file();
    if (!file || this.isLoading()) return;

    this.status.set('loading');
    this.errorMessage.set(null);

    this.ocr
      .extractText(file)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (text) => {
          this.text.set(text);
          this.status.set('success');
        },
        error: (error: unknown) => {
          this.errorMessage.set(
            error instanceof OcrError ? error.message : 'Something went wrong. Please try again.',
          );
          this.status.set('error');
        },
      });
  }

  private revokePreview(): void {
    const url = this.previewUrl();
    if (url) URL.revokeObjectURL(url);
  }
}
