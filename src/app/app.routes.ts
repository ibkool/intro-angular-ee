import { Routes } from '@angular/router';
import { BindingsComponent } from './core/bindings/bindings';
import { NgModelComponent } from './core/ng-model/ng-model';
import { SignalsComponent } from './core/signals/signals';
import { ControlFlowComponent } from './core/control-flow/control-flow';
import { RatingComponent } from './core/rating/rating';
import { PipesComponent } from './core/pipes/pipes';
import { DeferComponent } from './core/defer/defer';

export const routes: Routes = [
  {
    path: 'bindings',
    component: BindingsComponent,
  },
  {
    path: 'ng-model',
    component: NgModelComponent,
  },
  {
    path: 'signals',
    component: SignalsComponent,
  },
  {
    path: 'control-flow',
    component: ControlFlowComponent,
  },
  {
    path: 'component-communication',
    component: RatingComponent,
  },
  {
    path: 'pipes',
    component: PipesComponent,
  },
  {
    path: 'directives',
    loadComponent: () => import('./core/directives/directives').then((m) => m.DirectivesComponent),
  },
  {
    path: 'defer',
    component: DeferComponent,
  },
  {
    path: '',
    redirectTo: '/bindings',
    pathMatch: 'full',
  },
];
