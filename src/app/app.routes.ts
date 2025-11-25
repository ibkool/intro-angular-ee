import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout';
import { LoginComponent } from './core/auth/login/login';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'transactions',
        pathMatch: 'full',
      },
      {
        path: 'bindings',
        loadComponent: () =>
          import('./features/bindings/bindings').then((m) => m.BindingsComponent),
      },
      {
        path: 'ng-model',
        loadComponent: () => import('./features/ng-model/ng-model').then((m) => m.NgModelComponent),
      },
      {
        path: 'signals',
        loadComponent: () => import('./features/signals/signals').then((m) => m.SignalsComponent),
      },
      {
        path: 'control-flow',
        loadComponent: () =>
          import('./features/control-flow/control-flow').then((m) => m.ControlFlowComponent),
      },
      {
        path: 'component-communication',
        loadComponent: () =>
          import('./features/component-communication/component-communication').then(
            (m) => m.ComponentCommunicationComponent,
          ),
      },
      {
        path: 'pipes',
        loadComponent: () => import('./features/pipes/pipes').then((m) => m.PipesComponent),
      },
      {
        path: 'directives',
        loadComponent: () =>
          import('./features/directives/directives').then((m) => m.DirectivesComponent),
      },
      {
        path: 'defer',
        loadComponent: () => import('./features/defer/defer').then((m) => m.DeferComponent),
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./features/transactions/transactions').then((m) => m.TransactionsComponent),
      },
      {
        path: 'transactions/:id',
        loadComponent: () =>
          import('./features/transactions/transaction-detail').then(
            (m) => m.TransactionDetailComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
