const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');
const paddleW = 12, paddleH = 80, ballSize = 14;
const gap = 20;
let scoreL = 0, scoreR = 0;

let paddleL = {
  x: gap,
  y: canvas.height/2 - paddleH/2,
  dy: 0,
  speed: 5
};

let paddleR = {
  x: canvas.width-gap-paddleW,
  y: canvas.height/2 - paddleH/2,
  dy: 0,
  speed: 4
};

let ball = {
  x: canvas.width/2 - ballSize/2,
  y: canvas.height/2 - ballSize/2,
  dx: 5 * (Math.random()<0.5 ? 1 : -1),
  dy: (Math.random()-0.5)*8,
  speed: 5
};

function resetBall(direction = 1) {
  ball.x = canvas.width/2 - ballSize/2;
  ball.y = canvas.height/2 - ballSize/2;
  ball.dx = direction * 5;
  ball.dy = (Math.random()-0.5)*8;
}

function drawRect(x, y, w, h, color='#fff') {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color='#fff') {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI*2, false);
  ctx.closePath();
  ctx.fill();
}

function drawNet() {
  for(let i=0; i<canvas.height; i+=32){
    drawRect(canvas.width/2-2, i, 4, 20, '#aaa');
  }
}

function draw() {
  ctx.clearRect(0,0,canvas.width,