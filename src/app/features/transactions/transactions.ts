import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TransactionsFacade } from './transactions.facade';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})
export class TransactionsComponent implements OnInit {
  readonly facade = inject(TransactionsFacade);

  readonly vm = this.facade.vm;

  ngOnInit(): void {
    this.facade.loadTransactions();
  }
}
