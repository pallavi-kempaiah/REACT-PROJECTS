# Filterable Product Table

A React product catalog with live search filtering, in-stock filtering, category grouping, and lifted state.

## Features
- **Live Text Search:** Filter products by name in real time using a case-insensitive search input.
- **In-Stock Filter:** Toggle a checkbox to show only stocked items.
- **Category Grouping:** Automatically renders category header rows above matching items (`Fruits` and `Vegetables`).
- **Out-of-Stock Highlighting:** Displays out-of-stock product names in red for quick visual scanning.

## Concepts Practiced
- Lifting state up to a shared parent component (`FilterableProductTable`)
- Passing state and setter/handler props down to sibling components (`SearchBar` and `ProductTable`)
- Controlled inputs (`value` + `onChange` for text, `checked` + `onChange` for checkbox)
- Computing filtered and grouped UI elements during render instead of duplicating state
- Rendering lists with `key` props (`ProductCategoryRow` and `ProductRow`)

## How to Run
```bash
npm install
npm run dev