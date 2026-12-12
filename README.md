# T-Rex Runner

A small browser game inspired by the familiar offline dinosaur runner.

This project started as a simple idea: build a playable T-Rex game with
HTML, Tailwind CSS, CSS animations, and JavaScript. The finished result
is intentionally focused. The goal wasn't to recreate every feature of
the original game, but to understand how its main interactions work and
build them step by step.

## Preview

> Add a screenshot or GIF of the game here when you're ready.

## What the game does

-   Starts the game when the player presses **Space**.
-   Makes the dinosaur jump when **Space** is pressed.
-   Animates the cactus moving across the game area.
-   Detects collisions between the dinosaur and the cactus.
-   Stops the game and displays **GAME OVER!** when a collision happens.

To play again, refresh the page.

## Built with

-   **HTML** --- game structure and elements.
-   **Tailwind CSS** --- layout and utility styling.
-   **CSS** --- custom styling, sprite positioning, and animations.
-   **JavaScript (Vanilla JS)** --- game state, keyboard input, the game
    loop, collision detection, and game-over behavior.

No game engine was used. The main game logic is written in plain
JavaScript.

## How to run it

1.  Clone or download this repository.

2.  Open the project folder in your code editor.

3.  Install the dependencies:

    ``` bash
    npm install
    ```

4.  Start the Tailwind CSS watcher:

    ``` bash
    npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
    ```

5.  Open `index.html` in your browser.

Keep the Tailwind watcher running while you work on the styles so
changes are compiled.

## How it works

The project is built around a few small pieces of game logic rather than
a game framework.

### 1. Game state

A few boolean variables keep track of what is happening:

-   `isGameStarted` --- whether the game has started.
-   `isJumping` --- whether the dinosaur is currently jumping.
-   `isRunning` --- whether the running animation is active.
-   `isGameOver` --- whether the game has ended.

Keeping these values separate makes it easier to decide which actions
are allowed at each point in the game.

### 2. Player actions and animations

The `jump()` function handles the jump behavior. It checks the current
state, applies the jump class, and removes the running class while the
dinosaur is in the air.

The `gameRunning()` function brings the running animation back when the
jump animation finishes.

CSS handles the visual movement. JavaScript changes classes and state
instead of trying to animate every frame itself.

### 3. Starting the game

The `startGame()` function makes sure the game starts only once. It
activates the cactus animation and starts the game loop.

### 4. The game loop

The `gameLoop()` function repeatedly checks whether the dinosaur has
collided with the cactus.

It uses `requestAnimationFrame()` to schedule the next check. If a
collision is detected, the loop stops and the game-over behavior runs.

### 5. Collision detection

The project uses `getBoundingClientRect()` to get the current position
of the dinosaur and cactus.

Those rectangles are compared on both axes. A collision is detected when
the two rectangles overlap horizontally and vertically.

This is a straightforward form of rectangle-based collision detection,
often called AABB collision detection.

### 6. Game over

When a collision happens, `gameOver()` updates the game state, applies
the crash appearance, pauses the animations, and displays the game-over
message.

The game does not include an in-game restart button. Refreshing the page
starts a new run.

## What I learned

Building this project was about more than making a character jump. It
gave me a chance to practice connecting different JavaScript concepts
into one interactive system.

Some of the main things I worked through:

-   Selecting and updating DOM elements.
-   Listening for keyboard events and handling the Space key.
-   Using CSS classes to control visual states.
-   Keeping track of a game's state with boolean variables.
-   Separating behaviors into functions such as `jump()`, `startGame()`,
    `gameRunning()`, `checkCollision()`, and `gameOver()`.
-   Listening for CSS animation events with `animationstart` and
    `animationend`.
-   Reading element positions with `getBoundingClientRect()`.
-   Understanding rectangle overlap and collision detection.
-   Using `requestAnimationFrame()` to create a continuous game loop.
-   Debugging the interaction between JavaScript state and CSS
    animations.

One of the more challenging parts was getting the game to behave
correctly when a collision happened during a jump. It wasn't enough to
show a game-over message: the dinosaur and cactus also had to stop in
the right state. Working through that helped me understand how CSS
animation state and JavaScript game state affect each other.

## A note on the scope

This is a learning project, and I kept the feature set deliberately
small. It focuses on the core gameplay loop: start, jump, avoid the
obstacle, detect a collision, and show game over.

There is no score system, increasing difficulty, sound system, or
in-game restart flow. I chose not to add features just for the sake of
making the project bigger. The important part was understanding and
implementing the mechanics that are here.

## Project status

**Completed** --- built as part of my JavaScript learning journey.

------------------------------------------------------------------------

Made with patience, plenty of debugging, and a lot of attempts to get
the details right.
