let player;
let enemies = [];
let gameWon = false;
let level = 1;
let playerSize = 20;

function setup() {
  createCanvas(600, 400);

  player = {
    x: 40,
    y: 190,
    speed: 3
  };

  startLevel();
}

// This is the set up for each level
function startLevel() {

  if (level === 1) {
    enemies = [
      { x: 80, y: 100, w: 20, h: 20, speed: 5, direction: "horizontal" },
      { x: 180, y: 180, w: 20, h: 20, speed: -6, direction: "horizontal" },
      { x: 280, y: 260, w: 20, h: 20, speed: 4.5, direction: "vertical" },
      { x: 380, y: 140, w: 20, h: 20, speed: -4, direction: "vertical" },
      { x: 480, y: 300, w: 20, h: 20, speed: 4, direction: "horizontal" },
      { x: 280, y: 80, w: 20, h: 20, speed: -5, direction: "horizontal" },
      { x: 450, y: 260, w: 20, h: 20, speed: 5.5, direction: "vertical" },
      { x: 260, y: 140, w: 20, h: 20, speed: -5.5, direction: "vertical" }
    ];
  }
  else if (level === 2) {
    enemies = [
      { x: 100, y: 80, w: 20, h: 20, speed: 7, direction: "horizontal" },
      { x: 200, y: 150, w: 20, h: 20, speed: -8, direction: "horizontal" },
      { x: 300, y: 250, w: 20, h: 20, speed: 7, direction: "vertical" },
      { x: 400, y: 100, w: 20, h: 20, speed: -6, direction: "vertical" },
      { x: 150, y: 300, w: 20, h: 20, speed: 8, direction: "horizontal" },
      { x: 350, y: 180, w: 20, h: 20, speed: -7, direction: "horizontal" },
      { x: 480, y: 250, w: 20, h: 20, speed: 7, direction: "vertical" },
      { x: 250, y: 100, w: 20, h: 20, speed: -8, direction: "vertical" }
    ];
  }
  else if (level === 3) {
    enemies = [
      { x: 120, y: 70, w: 20, h: 20, speed: 9.5, direction: "horizontal" },
      { x: 220, y: 160, w: 20, h: 20, speed: -10, direction: "horizontal" },
      { x: 320, y: 240, w: 20, h: 20, speed: 9, direction: "vertical" },
      { x: 420, y: 120, w: 20, h: 20, speed: -9.5, direction: "vertical" },
      { x: 160, y: 280, w: 20, h: 20, speed: 10, direction: "horizontal" },
      { x: 360, y: 200, w: 20, h: 20, speed: -9, direction: "horizontal" },
      { x: 460, y: 220, w: 20, h: 20, speed: 10.5, direction: "vertical" },
      { x: 240, y: 120, w: 20, h: 20, speed: -10, direction: "vertical" }
    ];
  }

  // Reset player position
  player.x = 40;
  player.y = 190;
}

function draw() {
  background(40);

  // Display current level
  fill(255);
  textSize(18);
  textAlign(LEFT);
  text("Level: " + level, 20, 30);

  // Starting area
  fill(0, 200, 0);
  rect(10, 160, 60, 80);

  // Finish area
  fill(0, 200, 0);
  rect(530, 160, 60, 80);

  // This the movement area
  fill(255);
  textSize(14);
  text("START", 25, 150);
  text("FINISH", 535, 150);

  // Moving and drawing enemies
  for (let enemy of enemies) {

    if (enemy.direction === "horizontal") {
      enemy.x += enemy.speed;

      if (enemy.x <= 80 || enemy.x + enemy.w >= 520) {
        enemy.speed *= -1;
      }
    } 
    else {
      enemy.y += enemy.speed;

      if (enemy.y <= 10 || enemy.y + enemy.h >= 390) {
        enemy.speed *= -1;
      }
    }

    // Set enemy color based on level
    if (level === 3) {
      fill(0, 255, 0);    // Green
    } else if (level === 2) {
      fill(160, 32, 240); // Purple
    } else {
      fill(255, 0, 0);    // Red
    }
    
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

  // Keeps player inside area
  player.x = constrain(player.x, 0, width - playerSize);
  player.y = constrain(player.y, 0, height - playerSize);

  // Draw player
  fill(0, 100, 255);
  triangle(
    player.x, player.y,
    player.x + playerSize, player.y,
    player.x + playerSize / 2, player.y + playerSize
  );

  // Check if player reaches finish
  if (!gameWon &&
      player.x + playerSize >= 530 &&
      player.y > 160 &&
      player.y + playerSize < 240) {

    if (level === 1) {
      level = 2;
      startLevel();
    } 
    else if (level === 2) {
      level = 3;
      startLevel();
    }
    else if (level === 3) {
      gameWon = true;
    }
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

// RESTART GAME
function keyPressed() {
  if (gameWon && key === ' ') {
    level = 1;
    gameWon = false;
    startLevel();
  }
}