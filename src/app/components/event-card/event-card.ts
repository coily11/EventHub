import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppEvent } from '../../models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  readonly event = input.required<AppEvent>();
  readonly isFavorite = input(false);
  readonly favoriteToggled = output<number>();

  onToggleFavorite(): void {
    this.favoriteToggled.emit(this.event().id);
  }
}
