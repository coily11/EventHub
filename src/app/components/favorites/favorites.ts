import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppEvent } from '../../models/event.model';
import { FavoritesService } from '../../services/favorites.service';
import { EventCard } from '../event-card/event-card';
import { EVENTS } from '../event-list/event-list';

@Component({
  selector: 'app-favorites',
  imports: [EventCard, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {
  private readonly favorites = inject(FavoritesService);

  readonly favoriteIds = this.favorites.ids.asReadonly();
  readonly favoriteEvents = computed<AppEvent[]>(() =>
    EVENTS.filter((event) => this.favoriteIds().includes(event.id)),
  );

  toggleFavorite(id: number): void {
    this.favorites.toggle(id);
  }
}
