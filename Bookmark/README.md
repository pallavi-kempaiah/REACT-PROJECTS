# Bookmark Manager

A React application for saving, organizing, and launching book and resource links with persistent browser storage.

## Features
- **Add Bookmarks:** Enter a book or resource name along with its URL using controlled inputs.
- **Persistent Storage:** Automatically saves bookmarks to `localStorage` and restores them across page refreshes.
- **Quick Launch:** Open any saved URL in a new browser tab with a single click (`window.open`).
- **Input Validation:** Prevents empty or whitespace-only entries from being added to the list.

## Concepts Practiced
- `useState` (including lazy initialization from `localStorage`)
- `useEffect` (syncing state changes to `localStorage` via dependency arrays)
- Managing arrays of objects (`{ book, url }`) in React state
- Controlled form inputs (`value` and `onChange`)
- Dynamic list rendering with `.map()` and event handling

## How to Run
```bash
npm install
npm run dev