# Task Manager

A simple task manager application built in React with full CRUD functionality.

## Features
- **Add Tasks:** Enter and add new tasks to the list.
- **Update Tasks:** Edit existing tasks directly from the list.
- **Delete Tasks:** Remove completed or unwanted tasks.

## Concepts Used
- `useState` for managing input and task list state
- Controlled inputs (`value` + `onChange`)
- Dynamic list rendering with `.map()` and `key` props
- Immutable state updates using spread syntax (`[...tasks, task]`), `.map()`, and `.filter()`