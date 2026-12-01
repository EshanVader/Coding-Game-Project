
let player;
let enemies = [];
let gameWon = false;

let playerSize = 20;

function setup() {
  createCanvas(600, 400);

  player = {
    x: 40,
    y: 190,
    speed: 3
  };

  // Moving red obstacles
  enemies = [
    { x: 80, y: 100, w: 20, h: 20, speed: 3, direction: "horizontal" },
    { x: 180, y: 180, w: 20, h: 20, speed: -4, direction: "horizontal" },
    { x: 280, y: 260, w: 20, h: 20, speed: 3.5, direction: "vertical" },
    { x: 380, y: 140, w: 20, h: 20, speed: -3, direction: "vertical" },
    { x: 480, y: 300, w: 20, h: 20, speed: 3, direction: "horizontal" },
    { x: 280, y: 80, w: 20, h: 20, speed: -4, direction: "horizontal" },
    { x: 450, y: 260, w: 20, h: 20, speed: 3.5, direction: "vertical" },
    { x: 260, y: 140, w: 20, h: 20, speed: -3, direction: "vertical" }
  ];
}

function draw() {
  background(40);

  // Starting area
  fill(0, 200, 0);
  rect(10, 160, 60, 80);

  // Finish area
  fill(0, 200, 0);
  rect(530, 160, 60, 80);

  // The player area
  fill(255);
  textSize(14);
  text("START", 15, 150);
  text("FINISH", 535, 150);

  // Move and draw enemies
  for (let enemy of enemies) {

    // Move enemies horizontally or vertically
if (enemy.direction === "horizontal") {
  enemy.x += enemy.speed;

  if (enemy.x <= 80 || enemy.x + enemy.w >= 520) {
    enemy.speed *= -1;
  }
} else {
  enemy.y += enemy.speed;

  if (enemy.y <= 50 || enemy.y + enemy.h >= 350) {
    enemy.speed *= -1;
  }
}

    fill(255, 0, 0);
    circle(enemy.x, enemy.y, enemy.w, enemy.h);

    // Check collision with player
    if (
      player.x < enemy.x + enemy.w &&
      player.x + playerSize > enemy.x &&
      player.y < enemy.y + enemy.h &&
      player.y + playerSize > enemy.y
    ) {
      player.x = 40;
      player.y = 190;
    }
  }

  // Player movement
  if (!gameWon) {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
      player.x -= player.speed;
    }

    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
      player.x += player.speed;
    }

    if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
      player.y -= player.speed;
    }

    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
      player.y += player.speed;
    }
  }

  // Keep player inside canvas
  player.x = constrain(player.x, 0, width - playerSize);
  player.y = constrain(player.y, 0, height - playerSize);

  // Draw player
  fill(0, 100, 255);
  rect(player.x, player.y, playerSize, playerSize);

  // Check if player reaches finish
  if (player.x + playerSize >= 530 &&
      player.y > 160 &&
      player.y + playerSize < 240) {
    gameWon = true;
  }

  // Winning message
  if (gameWon) {
    fill(255);
    textSize(30);
    textAlign(CENTER);
    text("LEVEL COMPLETE!", width / 2, 50);

    textSize(18);
  text("Press SPACE to play again", width / 2, 80);
  }
}
function keyPressed() {
  if (gameWon && key === ' ') {
    // Reset player position
    player.x = 40;
    player.y = 190;

    // Reset enemy positions and speeds
    enemies = [
    { x: 80, y: 100, w: 20, h: 20, speed: 3, direction: "horizontal" },
    { x: 180, y: 180, w: 20, h: 20, speed: -4, direction: "horizontal" },
    { x: 280, y: 260, w: 20, h: 20, speed: 3.5, direction: "vertical" },
    { x: 380, y: 140, w: 20, h: 20, speed: -3, direction: "vertical" },
    { x: 480, y: 300, w: 20, h: 20, speed: 3, direction: "horizontal" },
    { x: 280, y: 80, w: 20, h: 20, speed: -4, direction: "horizontal" },
    { x: 450, y: 260, w: 20, h: 20, speed: 3.5, direction: "vertical" },
    { x: 260, y: 140, w: 20, h: 20, speed: -3, direction: "vertical" }
    ];

    // Allow the player to win again
    gameWon = false;
  }
}