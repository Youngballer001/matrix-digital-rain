# Matrix Digital Rain

A responsive Matrix-inspired digital rain animation built with HTML, CSS, vanilla JavaScript, and the HTML Canvas API.

## Features
- Falling streams of Japanese katakana, numbers, and Latin characters
- Adjustable rain speed, character density, and glow intensity
- Pause, resume, and restart controls
- Toggle the central title section
- Responsive canvas sizing for desktop and mobile
- No framework or build process required

## Project structure
```text
matrix-digital-rain/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── README.md
└── .gitignore
```

## Run locally
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` with the Live Server extension, or open it directly in a browser.

Google Fonts require an internet connection; the animation itself runs locally.

## Controls
- Pause rain / Resume rain: stop or continue the animation.
- Restart: clear the canvas and reset the character streams.
- Rain speed: control the falling speed.
- Character density: control how many streams draw on each frame.
- Glow intensity: adjust the green glow.
- Show center text: hide or show the hero title.

## Concepts practiced
- HTML Canvas and 2D rendering
- `requestAnimationFrame()` animation loops
- Arrays and random values
- DOM selection and event listeners
- Range inputs and checkbox controls
- Responsive canvas sizing and device pixel ratio

## Push to GitHub
Create an empty GitHub repository named `matrix-digital-rain`, then run:

```bash
git init
git add .
git commit -m "Build Matrix Digital Rain animation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/matrix-digital-rain.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git is already initialized, check `git status` and `git remote -v` before setting up a remote.
