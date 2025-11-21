let player = document.getElementById('player');
let target = document.getElementById('target');
let scoreEl = document.getElementById('score');
let levelEl = document.getElementById('level');
let timeEl = document.getElementById('time');

let gameArea = document.getElementById('gameArea');

let score = 0;
let level = 1;
let step = 3; // movement speed
let timeLeft = 30; // seconds
let timerInterval;

// Initialize player position
player.style.left = "175px";
player.style.top = "350px";

// Keep track of keys pressed
let keys = {};
document.addEventListener("keydown", (e) => keys[e.key] = true);
document.addEventListener("keyup", (e) => keys[e.key] = false);

// Continuous movement
function movePlayer() {
    let left = parseInt(player.style.left);
    let top = parseInt(player.style.top);

    if (keys["ArrowLeft"] && left > 0) player.style.left = (left - step) + "px";
    if (keys["ArrowRight"] && left < gameArea.clientWidth - 50) player.style.left = (left + step) + "px";
    if (keys["ArrowUp"] && top > 0) player.style.top = (top - step) + "px";
    if (keys["ArrowDown"] && top < gameArea.clientHeight - 50) player.style.top = (top + step) + "px";

    checkCollision();
    requestAnimationFrame(movePlayer);
}

// Check collision
function checkCollision() {
    let playerRect = player.getBoundingClientRect();
    let targetRect = target.getBoundingClientRect();

    if (
        playerRect.left < targetRect.left + targetRect.width &&
        playerRect.left + playerRect.width > targetRect.left &&
        playerRect.top < targetRect.top + targetRect.height &&
        playerRect.top + playerRect.height > targetRect.top
    ) {
        score++;
        scoreEl.textContent = score;
        randomPosition();

        if (score % 5 === 0) {
            level++;
            levelEl.textContent = level;
            step += 0.5; // increase speed slightly
        }
    }
}

function randomPosition() {
    let x = Math.floor(Math.random() * (gameArea.clientWidth - 50));
    let y = Math.floor(Math.random() * (gameArea.clientHeight - 50));
    target.style.left = x + "px";
    target.style.top = y + "px";
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert(`Time's up! Your final score: ${score}`);
            // reset game
            score = 0;
            level = 1;
            step = 3;
            timeLeft = 30;
            scoreEl.textContent = score;
            levelEl.textContent = level;
            timeEl.textContent = timeLeft;
            player.style.left = "175px";
            player.style.top = "350px";
            randomPosition();
            startTimer();
        }
    }, 1000);
}

// Start game
randomPosition();
startTimer();
movePlayer();
