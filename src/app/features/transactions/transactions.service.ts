import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs';
import { API_URL, ENDPOINTS } from '../../shared/models/constants';
import { Transaction } from '../../shared/models/models';

@Injectable({
  providedIn: 'root',
})
export class TransactionsService {
  readonly #http = inject(HttpClient);
  readonly #cache = new Map<string, Observable<Transaction>>();

  getTransactions(): Observable<Transaction[]> {
    return this.#http.get<Transaction[]>(`${API_URL}${ENDPOINTS.TRANSACTIONS}`);
  }

  getTransaction(id: string): Observable<Transaction> {
    if (this.#cache.has(id)) {
      return this.#cache.get(id)!;
    }

    const url = `${API_URL}${ENDPOINTS.TRANSACTIONS}/${id}`;
    const observable = this.#http.get<Transaction>(url).pipe(shareReplay(1));
    this.#cache.set(id, observable);

    return observable;
  }
}
