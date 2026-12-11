# React Tic-Tac-Toe

## About the Project

This is an interactive, two-player Tic-Tac-Toe web application built with React and Vite. I created this project as my hands-on introduction to React by working through the official [react.dev tutorial](https://react.dev/learn/tutorial-tic-tac-toe), focusing on understanding how component state, props, and immutable updates work under the hood.

Beyond the base tutorial, I customized the interface with a dark navy and sky-blue theme, adjusted the move history layout, and updated the game-start action to reset the board and clear previous move buttons for a fresh match.

## Features

- **Two-Player Turn Logic:** Alternates cleanly between `X` and `O` and displays the current player or winner.
- **Win Detection:** Checks all rows, columns, and diagonals after each move and locks the board once a player wins.
- **Move History & Time Travel:** Tracks every board snapshot so players can revisit earlier states in the match.
- **Full Game Reset:** Clicking **Go to game start** clears recorded moves and resets the grid.
- **Custom Dark UI:** Styled with a navy (`#063959`) background, sky-blue (`#4da5dd`) borders, rounded squares, and side-by-side board/history layout.

## What I Learned

- Structuring an app into modular components (`Square`, `Board`, `Game`)
- Managing state with the `useState` hook
- Lifting state up to coordinate shared data between parent and child components
- Updating arrays immutably with `.slice()` and the spread operator (`...`)
- Rendering dynamic lists with `.map()` and unique `key` props

## Running Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
   cd <your-repo-name>

## install dependencies
  npm install

## Run the app
 npm run dev