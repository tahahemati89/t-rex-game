// Elements 
const cactus = document.querySelector(".cactus");
const dino = document.querySelector(".dino");
const gameMessage = document.querySelector(".game-message");

// State
let isJumping = false;
let isGameStarted = false;
let isRunning = false
let isGameOver = false;

// Functions
const jump = () => {
    if (isGameOver) {
        return;
    }
    if (!isJumping) {
        isJumping = true;
        dino.classList.add("dino-jump");
        dino.classList.remove("dino-run");
        isRunning = false;
    }
}
const startGame = () => {
    if (!isGameStarted) {
        isGameStarted = true;
        cactus.classList.add("animate-cactus")
        gameLoop();
    }
}
const gameRuning = () => {
    if (isGameOver) {
        return;
    }
    if (!isRunning) {
        isRunning = true;
        dino.classList.add("dino-run")
    }
}

const gameLoop = () => {
    if (checkCollision()) {
        gameOver();
        return;
    }
    requestAnimationFrame(gameLoop);
}

const checkCollision = () => {
    const dinoRect = dino.getBoundingClientRect();
    const cactusRect = cactus.getBoundingClientRect();

    if (dinoRect.right > cactusRect.left &&
        dinoRect.left < cactusRect.right &&
        dinoRect.bottom > cactusRect.top &&
        dinoRect.top < cactusRect.bottom) {
        return true;
    } else {
        return false;
    }
}

const gameOver = () => {
    isGameOver = true;
    dino.classList.add("dino-crash");
    dino.style.animationPlayState = "paused";
    dino.classList.remove("dino-run")
    cactus.style.animationPlayState = "paused";

    gameMessage.style.display = "block"
    gameMessage.textContent = "GAME OVER!"
    gameMessage.style.animation = "none"
}


// events
document.addEventListener("keydown", (e) => {
    if (isGameOver) {
        return;
    }
    if (e.code === "Space") {
        jump();
        startGame();
        gameMessage.style.display = "none";
    }
})

dino.addEventListener("animationstart", (e) => {
    if (e.animationName === "dinoJump") {
        isRunning = false;
    }

})

dino.addEventListener("animationend", (e) => {
    if (isGameOver) {
        return;
    }
    if (e.animationName === "dinoJump") {
        isJumping = false;
        dino.classList.remove("dino-jump")
        gameRuning();
    }
})
