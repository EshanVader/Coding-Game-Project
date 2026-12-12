let player;
let enemies = [];
let gameWon = false;
let level = 1;
let playerSize = 20;
let hum;

// Preloads the MP3 sound file
function preload() {
  hum = loadSound("game music.mp3");
}

// This is the setup function that initializes the canvas and player position
function setup() {
  createCanvas(600, 400);

  player = {
    x: 40,
    y: 190,
    speed: 3
  };

  startLevel();
}

// This function sets up the enemies for each level and resets the player position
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
      { x: 100, y: 10, w: 20, h: 20, speed: 6, direction: "horizontal" },
      { x: 300, y: 40, w: 20, h: 20, speed: 7, direction: "horizontal" },
      { x: 120, y: 70, w: 20, h: 20, speed: 9.5, direction: "horizontal" },
      { x: 220, y: 160, w: 20, h: 20, speed: -10, direction: "horizontal" },
      { x: 320, y: 240, w: 20, h: 20, speed: 9, direction: "vertical" },
      { x: 420, y: 120, w: 20, h: 20, speed: -9.5, direction: "vertical" },
      { x: 160, y: 280, w: 20, h: 20, speed: 10, direction: "horizontal" },
      { x: 360, y: 200, w: 20, h: 20, speed: -9, direction: "horizontal" },
      { x: 460, y: 220, w: 20, h: 20, speed: 10.5, direction: "vertical" },
      { x: 240, y: 120, w: 20, h: 20, speed: -10, direction: "vertical" },
      { x: 120, y: 340, w: 20, h: 20, speed: 6.5, direction: "horizontal" },
      { x: 320, y: 370, w: 20, h: 20, speed: 7.5, direction: "horizontal" }
    ];
  }

  // Reset player position at the start of each level when dieing or starting a new level
  player.x = 40;
  player.y = 190;
}

function draw() {
  // Changing background color based on level
  if (level === 3) {
    background(25, 45, 55);   // Dark Teal for Level 3
  } else if (level === 2) {
    background(45, 30, 60);   // Dark purple for Level 2
  } else {
    background(40);           // Black for Level 1
  }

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

  // This is the movement area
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

    // Enemy color changing based on level
    if (level === 3) {
      fill(0, 255, 0);    // Green
    } else if (level === 2) {
      fill(160, 32, 240); // Purple
    } else {
      fill(255, 0, 0);    // Red
    }

    circle(enemy.x, enemy.y, enemy.w, enemy.h);

    // Collision detection between player and enemies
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

  // This is so when the player moves, the music starts
  if (!gameWon) {
    let movingLeft = keyIsDown(LEFT_ARROW) || keyIsDown(65);
    let movingRight = keyIsDown(RIGHT_ARROW) || keyIsDown(68);
    let movingUp = keyIsDown(UP_ARROW) || keyIsDown(87);
    let movingDown = keyIsDown(DOWN_ARROW) || keyIsDown(83);

    if (movingLeft || movingRight || movingUp || movingDown) {
      if (typeof userStartAudio === "function") {
        userStartAudio();
      } else if (typeof getAudioContext === "function" && getAudioContext().state !== "running") {
        getAudioContext().resume();
      }

      if (hum && hum.isLoaded() && !hum.isPlaying()) {
        hum.amp(0.2);
        hum.loop();
      }
    }

    if (movingLeft) {
      player.x -= player.speed;
    }

    if (movingRight) {
      player.x += player.speed;
    }

    if (movingUp) {
      player.y -= player.speed;
    }

    if (movingDown) {
      player.y += player.speed;
    }
  }

  // Constrains the player within the canvas boundaries
  player.x = constrain(player.x, 0, width - playerSize);
  player.y = constrain(player.y, 0, height - playerSize);

  // Draws the player as a triangle
  fill(0, 100, 255);
  triangle(
    player.x, player.y,
    player.x + playerSize, player.y,
    player.x + playerSize / 2, player.y + playerSize
  );

  // Check if player reaches the finish area and progresses to the next level or wins the game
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

  // Display winning message and instructions to restart the game
  if (gameWon) {
    background(20, 20, 30);
    fill(255, 220, 0);
    textSize(36);
    textAlign(CENTER, CENTER);
    text("YOU WIN!", width / 2, height / 2 - 20);

    fill(255);
    textSize(18);
    text("Press SPACE to play again", width / 2, height / 2 + 25);
  }
}

// This function resets the game when the player presses the space bar after winning
function keyPressed() {
  if (gameWon && key === ' ') {
    level = 1;
    gameWon = false;
    startLevel();
  }
}