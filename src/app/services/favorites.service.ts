import { Injectable, signal } from '@angular/core';

// Keeps the favorite ids alive when the user moves between pages.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly ids = signal<number[]>([]);
}
