import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TransactionDetailFacade } from './transaction-detail.facade';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs';

@Component({
  selector: 'app-transaction-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './transaction-detail.html',
  styleUrl: './transaction-detail.css',
})
export class TransactionDetailComponent implements OnInit, OnDestroy {
  readonly route = inject(ActivatedRoute);
  readonly facade = inject(TransactionDetailFacade);
  readonly #subscription = new Subscription();

  readonly vm = this.facade.vm;

  ngOnInit(): void {
    // Listen for route parameter changes (including initial load)
    this.#subscription.add(
      this.route.paramMap
        .pipe(filter((params) => !!params.get('id')))
        .subscribe((params) => {
          const id = params.get('id');
          if (id) {
            this.facade.loadTransaction(id);
          }
        }),
    );
  }

  ngOnDestroy(): void {
    this.#subscription.unsubscribe();
  }
}
