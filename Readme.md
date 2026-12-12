# React Projects

## 01 — Tic-Tac-Toe
An interactive two-player Tic-Tac-Toe game built in React:
- **Gameplay:** Alternating X and O turns on a 3×3 grid with live win and draw detection.
- **Game History / Reset:** Track moves and reset the board to start a new match.
- **Concepts Used:** `useState`, lifting state up, props, conditional rendering, and array state updates.

## 02 — Task Manager
A simple task manager application built in React with full CRUD functionality:
- **Add Tasks:** Enter and add new tasks to the list.
- **Update Tasks:** Edit existing tasks directly from the list.
- **Delete Tasks:** Remove completed or unwanted tasks.
- **Concepts Used:** `useState`, controlled inputs (`value` + `onChange`), `.map()`, and `.filter()`.

## 03 — Bookmark Manager
A book and link tracker built in React with `localStorage` persistence:
- **Save Links:** Store book names alongside their URLs using controlled inputs.
- **Persistent State:** Automatically saves and reloads bookmarks across browser refreshes using `localStorage`.
- **Quick Visit:** Open saved URLs directly in a new tab.
- **Concepts Used:** `useState` (lazy initialization), `useEffect`, object array state (`{ book, url }`), and `.map()`.

## 04 — Shopping List
A shopping list app with multi-field item objects, purchase toggling, and `localStorage` persistence:
- **Manage Items:** Add items with name and quantity, edit both fields, toggle bought status (strikethrough), and delete entries.
- **Persistent State:** Syncs item updates and toggle states automatically with `localStorage`.
- **Concepts Used:** `useState` (lazy initialization), `useEffect`, boolean toggling (`!entry.bought`), `.map()`, and `.filter()`.

## 05 Filterable Product Table
A searchable and filterable product catalog grouped by category:
- **Filter & Group:** Filter items by search text and stock status while grouping rows under category headers.
- **Concepts Used:** Lifting state up, callback props, controlled text and checkbox inputs, and derived rendering.