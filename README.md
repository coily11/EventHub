# EventHub

A small Angular application for a student association. Visitors can browse the events, filter them
by category, open the details of an event and manage a selection of favorites.

The project is client-side only: the data is written in the TypeScript code.

## Versions

| Tool        | Version |
| ----------- | ------- |
| Angular     | 21.2    |
| Angular CLI | 21.2    |
| TypeScript  | 5.9     |
| Node.js     | 22      |
| npm         | 10.9    |

## Installation and run

```bash
npm ci
npm start
```

Then open http://localhost:4200.

To build the project: `npm run build`.

## Component structure

```
src/app/
  models/event.model.ts          event interface
  services/favorites.service.ts  signal holding the favorite ids
  components/
    header/
    event-list/
    event-card/
    event-details/
    favorites/
    about/
    not-found/
  app.routes.ts
```

- **Header**: displays the application title and the navigation menu, and highlights the active page.
- **EventList**: holds the events, filters them by category and updates the favorites.
- **EventCard**: displays one event received with `input()` and reports the favorite click with `output()`.
- **EventDetails**: reads the `id` from the route and displays the matching event, or a "not found" message.
- **Favorites**: displays the saved events and lets visitors remove them from their selection.
- **About**: presents the application; it is loaded lazily with `loadComponent()`.
- **NotFound**: displayed for any unknown URL.

The favorite ids are kept in a small service so that the selection is not lost when the user leaves
the list page. They are reset when the browser page is reloaded.

## Routes

| URL           | Page                  |
| ------------- | --------------------- |
| `/`           | redirects to `/events` |
| `/events`     | list of events        |
| `/events/:id` | event details         |
| `/favorites`  | saved events          |
| `/about`      | presentation (lazy)   |
| `**`          | page not found        |

## Features completed

- List of 6 events in 4 categories, 2 of them free
- Category filter, with a "No events available" message (choose "Sport" to see it)
- Add and remove favorites, with a counter
- Favorites page listing saved events, with an empty state and remove controls
- Details page with handling of a non-existent id
- Navigation with active link, redirect and 404 page
- Lazy loading of the About page
- Layout for desktop and mobile

## Manual tests

| Case                  | How to check                     | Expected result                  |
| --------------------- | -------------------------------- | -------------------------------- |
| Initial display       | open `/`                         | redirect to `/events`, 6 cards   |
| Filter                | click "Workshop"                 | 2 cards                          |
| Empty list            | click "Sport"                    | "No events available"            |
| Favorites             | add, then remove                 | counter goes up, then down       |
| Favorites page        | save an event, open "Favorites"  | saved event appears; remove it   |
| Details               | click "View details"             | matching event                   |
| Non-existent id       | open `/events/99`                | "Event not found"                |
| Active link           | click "About"                    | "About" highlighted              |
| Unknown URL           | open `/nope`                     | 404 page                         |
| Lazy loading of About | Network tab, first click "About" | a new JavaScript file is loaded  |

## Screenshots

### Event list

![Event list](screenshots/1-event-list.png)

### Empty filter

![Empty filter](screenshots/2-empty-filter.png)

### Event details

![Event details](screenshots/3-event-details.png)

### Mobile view

![Mobile view](screenshots/4-mobile.png)
