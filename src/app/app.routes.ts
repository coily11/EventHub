import { Routes } from '@angular/router';
import { EventDetails } from './components/event-details/event-details';
import { EventList } from './components/event-list/event-list';
import { Favorites } from './components/favorites/favorites';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList },
  { path: 'events/:id', component: EventDetails },
  { path: 'favorites', component: Favorites },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about').then((m) => m.About),
  },
  { path: '**', component: NotFound },
];
