const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

// Game Objects
const PADDLE_WIDTH = 12, PADDLE_HEIGHT = 100, BALL_SIZE = 16;
const PLAYER_X = 20, CPU_X = canvas.width - 20 - PADDLE_WIDTH;

// Paddles & Ball
let playerY = canvas.height / 2 - PADDLE_HEIGHT / 2;
let cpuY = canvas.height / 2 - PADDLE_HEIGHT / 2;
let playerVelY = 0;
let mouseControl = false;

// Ball
let ball = {
  x: canvas.width / 2 - BALL_SIZE / 2,
  y: canvas.height / 2 - BALL_SIZE / 2,
  vx: Math.random() < 0.5 ? 5 : -5,
  vy: (Math.random() - 0.5) * 8,
  size: BALL_SIZE
};

// Scores
let playerScore = 0, cpuScore = 0;

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI, false);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, color) {
  ctx.fillStyle = color;
  ctx.font = "48px monospace";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}

function resetBall(scoredToPlayer) {
  ball.x = canvas.width / 2 - BALL_SIZE / 2;
  ball.y = canvas.height / 2 - BALL_SIZE / 2;
  ball.vx = (scoredToPlayer ? 5 : -5) * (Math.random() < 0.5 ? 1 : -1);
  ball.vy = (Math.random() - 0.5) * 8;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(val, max));
}

// Input: Mouse & Keyboard
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  mouseY -= PADDLE_HEIGHT / 2;
  playerY = clamp(mouseY, 0, canvas.height - PADDLE_HEIGHT);
  mouseControl = true;
});
window.addEventListener("keydown", (e) => {
  mouseControl = false;
  if (e.key === "ArrowUp") playerVelY = -7;
  else if (e.key === "ArrowDown") playerVelY = 7;
});
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") playerVelY = 0;
});

// Main Game Loop
function update() {
  // Move player paddle
  if (!mouseControl) {
    playerY += playerVelY;
    playerY = clamp(playerY, 0, canvas.height - PADDLE_HEIGHT);
  }

  // Move CPU paddle (simple AI)
  const cpuCenter = cpuY + PADDLE_HEIGHT / 2;
  if (cpuCenter < ball.y + BALL_SIZE / 2 - 10) cpuY += 5;
  else if (cpuCenter > ball.y + BALL_SIZE / 2 + 10) cpuY -= 5;
  cpuY = clamp(cpuY, 0, canvas.height - PADDLE_HEIGHT);

  // Move ball
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Collisions: Top & Bottom
  if (ball.y <= 0) { ball.y = 0; ball.vy *= -1; }
  if (ball.y + BALL_SIZE >= canvas.height) { ball.y = canvas.height - BALL_SIZE; ball.vy *= -1; }

  // Collisions: Player Paddle
  if (
    ball.x <= PLAYER_X + PADDLE_WIDTH &&
    ball.y + BALL_SIZE > playerY &&
    ball.y < playerY + PADDLE_HEIGHT
  ) {
    ball.x = PLAYER_X + PADDLE_WIDTH;
    ball.vx *= -1;
    // Add spin based on where it hit the paddle
    let collidePoint = (ball.y + BALL_SIZE / 2) - (playerY + PADDLE_HEIGHT / 2);
    ball.vy = collidePoint * 0.25;
  }

  // Collisions: CPU Paddle
  if (
    ball.x + BALL_SIZE >= CPU_X &&
    ball.y + BALL_SIZE > cpuY &&
    ball.y < cpuY + PADDLE_HEIGHT
  ) {
    ball.x = CPU_X - BALL_SIZE;
    ball.vx *= -1;
    let collidePoint = (ball.y + BALL_SIZE / 2) - (cpuY + PADDLE_HEIGHT / 2);
    ball.vy = collidePoint * 0.25;
  }

  // Scoring
  if (ball.x < -BALL_SIZE) {
    cpuScore++;
    resetBall(false);
  }
  if (ball.x > canvas.width + BALL_SIZE) {
    playerScore++;
    resetBall(true);
  }
}

// Draw Function
function render() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Background net
  for(let i=10; i < canvas.height; i+=40)
    drawRect(canvas.width/2-2, i, 4, 20, "#444");

  // Paddles
  drawRect(PLAYER_X, playerY, PADDLE_WIDTH, PADDLE_HEIGHT, "#fff"); // Player
  drawRect(CPU_X, cpuY, PADDLE_WIDTH, PADDLE_HEIGHT, "#fff");   // CPU
  // Ball
  drawCircle(ball.x + BALL_SIZE / 2, ball.y + BALL_SIZE / 2, BALL_SIZE / 2, "#0ff");

  // Scoreboard
  drawText(playerScore, canvas.width / 4, 60, "#fff");
  drawText(cpuScore, 3 * canvas.width / 4, 60, "#fff");
}

function gameLoop() {
  update();
  render();
  requestAnimationFrame(gameLoop);
}

gameLoop();