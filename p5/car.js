let player = {
  x: 225,
  y: 480,
  size: 50,
  speed: 5
}

let enemy = {
  x: 0, // Slumpmässig horisontell position
  y: -75,
  size: 50,
  speed: 5
}

let enemy2 = {
  x: 0, // Slumpmässig horisontell position
  y: -75,
  size: 50,
  speed: 7
}

let timeOfDay = 0;

let rotationAngle = 0;

let gameState = "START";

let score = 0; // Håller reda på spelarens poäng



function setup() {
  createCanvas(500, 600);
  enemy.x = floor(random(75, width - 75 - player.size)); // Slumpmässig horisontell position
  enemy2.x = floor(random(75, width - 75 - player.size)); // Slumpmässig horisontell position
}

function draw() {
  background('gray');

  if (gameState == "START") {
    //Rita upp startsida
    // Svart kanlinje för följande objekt
    stroke('black'); // Svart kantlinje
    strokeWeight(2);
    textAlign(CENTER);
    textSize(64);
    text("Krocka Inte!", width / 2, 200);
    textSize(24);
    text("Tryck på SPACE för att starta", width / 2, 300);
    fill('blue');

  } else if (gameState == "PLAY") {
    //Växla mellan dag och natt var 15:e sekund
    if (frameCount % (60 * 15) === 0) {
      timeOfDay = (timeOfDay + 1); // Växla mellan dag och natt
    }

    // Öka rotationsvinkeln för att skapa en roterande effekt
    rotationAngle = rotationAngle + 0.01;


    if (frameCount % 60 === 0) { // Öka poängen varje sekund
      score = score + 1;
      enemy.speed = enemy.speed * 1.02; // Öka hastigheten för motståndarbilen
      enemy2Speed = enemy2Speed * 1.02; // Öka hastigheten för motståndarbilen - lila
    }

    //Svart outline på allting
    stroke('black'); // Svart kantlinje
    strokeWeight(2); // Tjocklek på kantlinjen


    // Rita gräs på båda sidorna
    fill('green'); // Färg för gräs
    rect(0, 0, 75, height); // Gräs till vänster
    rect(width - 75, 0, 75, height); // Gräs till höger

    // Visa poängen
    fill('yellow');
    textSize(24);
    textAlign(LEFT);
    text("Poäng:", 1, 28); // Visa poängen längst upp till vänster

    // Visa själva poängen under "Poäng"
    textSize(20);
    text(score, 25, 55);

    //Vägmarkering
    stroke('white');
    strokeWeight(9);
    line(width / 2, 0, width / 2, height); // Mittlinje

    // Svart kanlinje för följande objekt
    stroke('black'); // Svart kantlinje
    strokeWeight(2);

    // Rita bilen
    fill('blue'); // Färg på bilen
    rect(player.x, player.y, player.size, player.size * 2, 4); // Rektangel för bilen

    // Tangentbordstyrning
    if (keyIsDown(RIGHT_ARROW) || keyIsDown('d') || keyIsDown('D')) {
      player.x = player.x + player.speed;
    }

    if (keyIsDown(LEFT_ARROW) || keyIsDown('a') || keyIsDown('A')) {
      player.x = player.x - player.speed;
    }

    if (keyIsDown(UP_ARROW) || keyIsDown('w') || keyIsDown('W')) {
      player.y = player.y - player.speed;
    }

    if (keyIsDown(DOWN_ARROW) || keyIsDown('s') || keyIsDown('S')) {
      player.y = player.y + player.speed;
    }

    // Begränsa bilens rörelse inom skärmen
    player.x = constrain(player.x, 75, width - 75 - player.size);
    player.y = constrain(player.y, 0, height - player.size * 2);

    // Rita motståndarbilen
    fill('red'); // Färg för motståndarbilen
    rect(enemy.x, enemy.y, enemy.size, enemy.size * 2, 4); // Form för motståndarbilen

    // Rita motståndarbilen - lila
    fill('purple'); // Färg för motståndarbilen
    rect(enemy2X, enemy2Y, enemy2Size, enemy2Size * 2, 4); // Form för motståndarbilen

    // Rita solen eller månen beroende på tid
    if (timeOfDay === 0) {
      // Dag
      fill('yellow');
      noStroke();
      push();
      translate(width - 50, 50); // Flytta till övre högra hörnet
      rotate(rotationAngle); // Rotera solen
      ellipse(0, 0, 80, 80); // Rita solen.
      
      // Lägg till detaljer (strålar)
      stroke('orange');
      strokeWeight(3);
      line(0, -50, 0, -40); // Övre strålen
      line(0, 50, 0, 40); // Nedre strålen
      line(-50, 0, -40, 0); // Vänstra strålen
      line(50, 0, 40, 0); // Högra strålen
      pop();
    } if (timeOfDay === 1) {
      // Natt
      fill('white');
      noStroke();
      push();
      translate(width - 50, 50); // Flytta till övre högra hörnet
      rotate(rotationAngle); // Rotera månen
      ellipse(0, 0, 80, 80); // Rita månen

      // Lägg till detaljer (kratrar)
      fill('lightgray');
      noStroke();
      ellipse(-20, -20, 15, 15); // Övre vänstra kratern
      ellipse(10, 10, 10, 10); // Nedre högra kratern
      ellipse(20, -10, 8, 8); // Övre högra kratern
      pop();

      // Minska ljusstyrkan för att simulera natt
      fill(0, 0, 0, 150); // Halvtransparent svart lager
      rect(0, 0, width, height); // Täck hela skärmen
    }

    // Flytta motståndarbilen nedåt
    enemy.y = enemy.y + enemy.speed;

    // Flytta motståndarbilen nedåt - lila
    enemy2Y = enemy2Y + enemy2Speed;

    // Återställ motståndarbilen när den lämnar skärmen
    if (enemy.y > height) {
      enemy.y = -100; // Starta om ovanför skärmen
      enemy.x = random(75, width - 75 - enemy.size); // Slumpa ny horisontell position
    }

    // Återställ motståndarbilen när den lämnar skärmen - lila
    if (enemy2Y > height) {
      enemy2Y = -100; // Starta om ovanför skärmen
      enemy2X = random(75, width - 75 - enemy2Size); // Slumpa ny horisontell position
    }

    // Kollision
    if (
      player.x + player.size > enemy.x
      && player.y + player.size * 2 > enemy.y
      && player.x < enemy.x + enemy.size
      && player.y < enemy.y + enemy.size * 2
    ) {
      gameState = "GAMEOVER";
    }

    // Kollision - lila
    if (
      player.x + player.size > enemy2X
      && player.y + player.size * 2 > enemy2Y
      && player.x < enemy2X + enemy2Size
      && player.y < enemy2Y + enemy2Size * 2
    ) {
      gameState = "GAMEOVER";
    }

    // Kontrollera att bilarna inte krockar
    if (enemy2Y <= enemy.y + player.size * 2 && enemy2X < enemy.x + enemy.size && enemy2X + enemy2Size > enemy.x) {
      enemy2X = floor(random(75, width - 75 - enemy2Size));
      enemy2Y = -105;
    }

    } else if (gameState == "GAMEOVER") {
    // Rita upp GameOver-sida med möjlighet att börja om.
    textSize(50);
    textAlign(CENTER);
    stroke('black'); // Svart kantlinje
    text("Du Krockade!!!", width / 2, 165);
    fill('red');

    // Visa poängen spelaren nådde
    fill('yellow');
    textSize(30);
    text("Poäng: " + score, width / 2, 220); // Visa poängen under "Du Krockade!!!"

    fill('red');
    textSize(21);
    text("Tryck SPACE för Restart", width / 2, 400);
  }
}

function keyPressed() {
  //Starta spelet när man trycker blanksteg.
  if (keyCode == 32) {
    gameState = "PLAY";

    score = 0; // Återställ poängen när spelet startar om

    enemy.x = floor(random(75, width - 75 - enemy.size)); // Slumpmässig horisontell position
    enemy.y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

    enemy2X = floor(random(75, width - 75 - enemy2Size)); // Slumpmässig horisontell position
    enemy2Y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

    player.x = floor(random(75, width - 75 - player.size)); // Slumpmässig horisontell position
    player.y = 480;

    enemy.speed = 6; // Återställ hastigheten för motståndarbilen
    enemy2Speed = 8; // Återställ hastigheten för motståndarbilen - lila

    timeOfDay = 0; // Återställ tiden på dagen till dag
  }
}

/*
// Nollställ spelets grundvärden
function resetGame(){
  score = 0; // Återställ poängen när spelet startar om

  enemy.x = floor(random(75, width - 75 - enemy.size)); // Slumpmässig horisontell position
  enemy.y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

  enemy2X = floor(random(75, width - 75 - enemy2Size)); // Slumpmässig horisontell position
  enemy2Y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

  player.x = floor(random(75, width - 75 - player.size)); // Slumpmässig horisontell position
  player.y = 480;
}
  */