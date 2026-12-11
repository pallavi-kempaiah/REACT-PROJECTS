# Shopping List

A React shopping list application built with `useState`, `useEffect`, and `localStorage` persistence.

## Features
- **Add Items:** Enter an item name and positive quantity to add `{ item, quantity, bought: false }` entries to the list.
- **Edit Name & Quantity:** Update both the item name and quantity of an existing item with validation.
- **Toggle Bought Status:** Click an item label to toggle its `bought` state and apply a strikethrough style.
- **Delete Items:** Remove unwanted or completed items from the list.
- **Persistent Storage:** Automatically saves and restores the list across page refreshes using `localStorage`.

## Concepts Practiced
- `useState` (including lazy initialization from `localStorage`)
- `useEffect` (syncing state changes to `localStorage` on `[items]`)
- Updating boolean flags (`!entry.bought`) and object properties immutably with `.map()`
- Removing items by index with `.filter()`
- Controlled text and numeric inputs (`Number(e.target.value)`)

## How to Run
```bash
npm install
npm run dev