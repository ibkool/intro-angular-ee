import { Injectable, inject, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, distinctUntilChanged, Subject, switchMap, tap } from 'rxjs';
import { TransactionsService } from './transactions.service';
import { Transaction } from '../../shared/models/models';

export interface TransactionDetailViewModel {
  transaction: Transaction | null;
  isLoading: boolean;
  error: Error | null;
}

@Injectable({
  providedIn: 'root',
})
export class TransactionDetailFacade {
  readonly #transactionsService = inject(TransactionsService);
  readonly #id = signal<string>('');
  readonly #loadTrigger = new Subject<string>();
  readonly #isLoading = signal<boolean>(false);
  readonly #error = signal<Error | null>(null);

  readonly #transaction$ = this.#loadTrigger.pipe(
    distinctUntilChanged(),
    switchMap((id: string) => {
      if (!id) {
        return of(null);
      }
      this.#isLoading.set(true);
      this.#error.set(null);
      return this.#transactionsService.getTransaction(id).pipe(
        distinctUntilChanged(
          (prev: Transaction | null, curr: Transaction | null) =>
            JSON.stringify(prev) === JSON.stringify(curr),
        ),
        tap(() => {
          this.#isLoading.set(false);
        }),
        catchError((err: unknown) => {
          this.#error.set(err instanceof Error ? err : new Error(String(err)));
          this.#isLoading.set(false);
          return of(null);
        }),
      );
    }),
  );

  readonly transaction = toSignal(this.#transaction$, { initialValue: null });
  readonly isLoading = this.#isLoading.asReadonly();
  readonly error = this.#error.asReadonly();

  readonly vm = computed<TransactionDetailViewModel>(() => ({
    transaction: this.transaction(),
    isLoading: this.isLoading(),
    error: this.error(),
  }));

  loadTransaction(id: string): void {
    // Only load if the ID has changed
    if (this.#id() !== id) {
      this.#id.set(id);
      this.#loadTrigger.next(id);
    }
  }
}
