# Wordle Helper

A small browser-based tool that helps filter possible Wordle solutions based on
game feedback (green, yellow, and gray letters).

The project is written in plain JavaScript and runs entirely in the browser.

---

## Features

- Wordle-style pattern matching (green / yellow / gray)
- Accurate filtering of possible words
- Word list loaded once and cached for reuse
- No frameworks or external dependencies

---

## Project Structure

.
├── index.html # Application UI
├── script.js # Wordle solver logic
├── words.js # Word list loader and cache
├── words.txt # Dictionary (one word per line)
└── README.md

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/wordle-helper.git
cd wordle-helper
```

### 2. Run a Local Server

This project uses ES modules, so it must be served from a local server.  
You can use either of the following methods:

#### Option 1: VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Open the project folder in VS Code.
3. Right-click on `index.html`.
4. Select **Open with Live Server**.
5. The app will open in your default browser.

#### Option 2: Python HTTP Server

1. Open a terminal in the project folder.
2. Run one of the following commands depending on your Python version:

```bash
# Python 3
python -m http.server

# Python 2
python -m SimpleHTTPServer
```

3.Open your browser and navigate to:

```bash
# Python 3
http://localhost:8000

```

## Usage

1. Open the application in your browser.
2. Load the word list (`words.txt`) if needed.
3. Enter your guessed word and the feedback pattern.

### Pattern Format

| Symbol | Meaning                                      |
| ------ | -------------------------------------------- |
| `g`    | Green — correct letter in correct position   |
| `y`    | Yellow — letter exists but in wrong position |
| `b`    | Gray — letter does not exist in the word     |

Example:

```text
Guess:   rough
Pattern: b b b g g

```
