---
id: 22-tic-tac-toe-oop-architecture-othello-move-logic
title: "Tic-Tac-Toe OOP Architecture & Othello Move Logic"
sidebar_label: "Tic-Tac-Toe OOP Architecture & Othello Move Logic"
sidebar_position: 22
slug: /java-codingninja/java/java_interview_qa_simple/22-tic-tac-toe-oop-architecture-othello-move-logic
description: "Tic-Tac-Toe OOP Architecture & Othello Move Logic"
last_update:
  date: 2026-12-24
---

## Object-Oriented Programming (OOPS IV) | Tic-Tac-Toe OOP Architecture & Othello Move Logic

## OOP Game Design

### Q1. How is the Tic-Tac-Toe game split into classes?

- `Board`: Holds the `3 × 3` grid, move count, status constants (`PLAYER_1_WINS`, `DRAW`, `INVALID`, etc.), and checks wins/draws inside `move()`.
- `Player`: Stores private `name` and `symbol` with validated getters/setters.
- `TicTacToe`: Runs the game loop, ensures players pick different symbols, and flips turns only on valid moves.

:::tip
Board (grid + rules) + Player (name + symbol) + TicTacToe (game loop).
:::

### Q2. How does `Board.move()` check for a win or draw, and how does Othello's `move()` work?

**Tic-Tac-Toe:** Check bounds & empty cell → place symbol → check current row, current column, and both diagonals → if `count == 9` return `DRAW`.

**Othello:** Use direction arrays to explore all **8 directions** from the placed cell; if your symbol brackets opponent pieces, flip the pieces in between.

:::tip
Tic-Tac-Toe = Row/Col/2 Diagonals; Othello = 8 directions.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Tic-Tac-Toe OOP Architecture & Othello Move Logic](/img/java-codingninja/java/java_interview_qa_simple/22-tic-tac-toe-oop-architecture-othello-move-logic/java_page-0022.jpg)

</details>