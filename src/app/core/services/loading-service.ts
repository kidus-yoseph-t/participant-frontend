import { Service, computed, signal } from '@angular/core';

@Service()
export class LoadingService {
  private readonly pending = signal(0);
  readonly isLoading = computed(() => this.pending() > 0);

  show(): void {
    this.pending.update(n => n + 1);
  }

  hide(): void {
    this.pending.update(n => Math.max(0, n - 1));
  }
}