# Higher or Lower

A browser-based card game built with HTML, CSS and JavaScript. A card is shown face up, and you guess whether the next card from a shuffled 52-card deck will be higher or lower.

## How to play
- Click **Higher** or **Lower** (or press the Up/H and Down/L keys).
- Aces are high. If both cards have the same rank, nothing changes and you draw again.
- Each correct guess scores 10 points, plus a 5-point bonus for every extra step in your streak.
- You have 3 lives. The game ends when you run out of lives or clear the deck.

## Features
- Full 52-card deck, shuffled with the Fisher-Yates algorithm
- 3D card flip animation
- Score, streak, lives and cards-left counters
- Best score saved in the browser with `localStorage`
- Keyboard controls and a responsive layout for phones and desktops

## Project structure
```
higher-or-lower/
├── index.html   # page structure
├── style.css    # styling and animations
├── script.js    # game logic
└── README.md
```

## Run it
Download or clone the repository and open `index.html` in any modern browser. No installation is needed.

## Concepts used
- HTML: semantic page structure
- CSS: flexbox, CSS variables, 3D transforms, media queries
- JavaScript: arrays and objects, DOM manipulation, event listeners, timers (`setTimeout`), `localStorage`

## Author
Your Name, Your Class, IWT Assignment
