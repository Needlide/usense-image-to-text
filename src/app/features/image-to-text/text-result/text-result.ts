import { Component, DestroyRef, inject, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-text-result',
  styleUrl: './text-result.css',
  templateUrl: './text-result.html',
})
export class TextResult {
  readonly text = input.required<string>();

  protected readonly copied = signal(false);
  protected readonly copyFailed = signal(false);

  private resetTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.resetTimer));
  }

  protected async copy(): Promise<void> {
    this.copyFailed.set(false);
    try {
      await navigator.clipboard.writeText(this.text());
      this.copied.set(true);
      clearTimeout(this.resetTimer);
      this.resetTimer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copyFailed.set(true);
    }
  }
}
