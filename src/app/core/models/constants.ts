import { MenuItem } from './models';

export const MENU_ITEMS: MenuItem[] = [
  { path: '/bindings', label: 'Bindings', icon: 'code' },
  { path: '/ng-model', label: 'ngModel', icon: 'input' },
  { path: '/signals', label: 'Signals', icon: 'signal_cellular_alt' },
  { path: '/control-flow', label: 'Control Flow', icon: 'call_split' },
  {
    path: '/component-communication',
    label: 'Component Communication',
    icon: 'share',
  },
  { path: '/pipes', label: 'Pipes', icon: 'transform' },
  { path: '/directives', label: 'Directives', icon: 'settings' },
  { path: '/defer', label: 'Defer', icon: 'schedule' },
];
