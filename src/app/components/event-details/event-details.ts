import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../event-list/event-list';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Filled from the :id route parameter (withComponentInputBinding).
  readonly id = input.required<string>();

  readonly event = computed(() => EVENTS.find((event) => event.id === Number(this.id())));
}
