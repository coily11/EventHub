import { Component, computed, inject, signal } from '@angular/core';
import { AppEvent } from '../../models/event.model';
import { FavoritesService } from '../../services/favorites.service';
import { EventCard } from '../event-card/event-card';

export const EVENTS: AppEvent[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2027-01-16',
    place: 'Campus, Lab B2',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'An introduction to TypeScript: types, interfaces and classes, with short exercises to practise each notion.',
  },
  {
    id: 2,
    title: 'Introduction to Machine Learning',
    category: 'Talk',
    date: '2027-01-23',
    place: 'Amphitheatre A',
    price: 0,
    imageUrl: 'assets/machine-learning.svg',
    description:
      'A talk about the basics of machine learning and the steps of a small data project, followed by questions.',
  },
  {
    id: 3,
    title: 'Developers Meetup',
    category: 'Meetup',
    date: '2027-02-05',
    place: 'Student Club Room',
    price: 5,
    imageUrl: 'assets/meetup.svg',
    description:
      'An informal evening to meet other students, share your projects and find teammates.',
  },
  {
    id: 4,
    title: 'Coding Challenge',
    category: 'Competition',
    date: '2027-02-20',
    place: 'Computer Room C1',
    price: 10,
    imageUrl: 'assets/coding.svg',
    description:
      'Teams of three solve algorithm problems against the clock. Prizes for the three best teams.',
  },
  {
    id: 5,
    title: 'UI Design Workshop',
    category: 'Workshop',
    date: '2027-03-06',
    place: 'Design Studio',
    price: 15,
    imageUrl: 'assets/design.svg',
    description:
      'Learn the basics of layout, colour and typography by redesigning a mobile screen.',
  },
  {
    id: 6,
    title: 'Cybersecurity Talk',
    category: 'Talk',
    date: '2027-03-19',
    place: 'Amphitheatre B',
    price: 3,
    imageUrl: 'assets/security.svg',
    description:
      'Common attacks on web applications and the simple habits that help to prevent them.',
  },
];

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private readonly favorites = inject(FavoritesService);

  readonly events = signal<AppEvent[]>(EVENTS);
  readonly categories = ['All', 'Workshop', 'Talk', 'Meetup', 'Competition', 'Sport'];
  readonly selectedCategory = signal('All');

  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return this.events();
    }
    return this.events().filter((event) => event.category === category);
  });

  readonly favoriteIds = this.favorites.ids.asReadonly();
  readonly favoritesCount = computed(() => this.favoriteIds().length);

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: number): void {
    this.favorites.ids.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
