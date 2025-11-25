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
  // DI
  // State
  // Derived load params
  //Resource: transactions list
  // Derived signals
  // Filtered transactions based on search
  // Public actions
  // VM
}
