import { Injectable, signal } from '@angular/core';

// Keeps the favorite ids alive when the user moves between pages.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly ids = signal<number[]>([]);

  toggle(id: number): void {
    this.ids.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }

  isFavorite(id: number): boolean {
    return this.ids().includes(id);
  }
}
