import { Injectable, inject, signal, computed, resource } from '@angular/core';
import { firstValueFrom, of } from 'rxjs';
import { distinctUntilChanged } from 'rxjs';
import { TransactionsService } from './transactions.service';
import { Transaction } from '../../shared/models/models';

export interface TransactionsViewModel {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class TransactionsFacade {
  readonly #service = inject(TransactionsService);

  /** State */
  readonly #loadTrigger = signal<number>(0);
  readonly searchTerm = signal<string>('');

  /** Derived load params */
  readonly #loadParams = computed(() => ({
    trigger: this.#loadTrigger(),
  }));

  /** Resource: transactions list */
  readonly #transactionsResource = resource<Transaction[], { trigger: number }>({
    params: () => this.#loadParams(),
    loader: ({ params }: { params: { trigger: number } }) => {
      if (params.trigger === 0) {
        return Promise.resolve([]);
      }
      return firstValueFrom(this.#service.getTransactions());
    },
  });

  /** Transactions derived signals */
  readonly transactions = computed(() => this.#transactionsResource.value() ?? []);

  /** Filtered transactions based on search */
  readonly filteredTransactions = computed(() => {
    const transactions = this.transactions();
    const search = this.searchTerm().trim().toLowerCase();

    if (!search) {
      return transactions;
    }

    return transactions.filter(
      (transaction: Transaction) =>
        transaction.description?.toLowerCase().includes(search) ||
        transaction.id?.toLowerCase().includes(search) ||
        transaction.category?.toLowerCase().includes(search) ||
        transaction.type?.toLowerCase().includes(search) ||
        transaction.amount?.toString().includes(search),
    );
  });

  /** Public actions */
  loadTransactions(): void {
    this.#loadTrigger.update((count: number) => count + 1);
  }

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  /** View model */
  readonly vm = computed<TransactionsViewModel>(() => ({
    transactions: this.transactions(),
    filteredTransactions: this.filteredTransactions(),
    searchTerm: this.searchTerm(),
    isLoading: this.#transactionsResource.isLoading(),
    error: this.#transactionsResource.error()?.message ?? null,
  }));
}
