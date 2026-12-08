let timeOfDay = 0;

let rotationAngle = 0;

let carX = 225;
let carY = 480;
let carSize = 50;
let carSpeed = 5;

let gameState = "START";

let score = 0; // Håller reda på spelarens poäng

let enemyX; // Slumpmässig horisontell position
let enemyY = -75; // Startposition för motståndarbilen (y, utanför skärmen)
let enemySize = 50; // Storlek på motståndarbilen
let enemySpeed = 6; // Hastighet för motståndarbilen

// Lila bil
let enemy2X; // Slumpmässig horisontell position
let enemy2Y = -75; // Startposition för motståndarbilen (y, utanför skärmen)
let enemy2Size = 50; // Storlek på motståndarbilen
let enemy2Speed = 8; // Hastighet för motståndarbilen

function setup() {
  createCanvas(500, 600);
  enemyX = floor(random(75, width - 75 - carSize)); // Slumpmässig horisontell position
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
      enemySpeed = enemySpeed * 1.02; // Öka hastigheten för motståndarbilen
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
    rect(carX, carY, carSize, carSize * 2, 4); // Rektangel för bilen

    // Tangentbordstyrning
    if (keyIsDown(RIGHT_ARROW) || keyIsDown('d') || keyIsDown('D')) {
      carX = carX + carSpeed;
    }

    if (keyIsDown(LEFT_ARROW) || keyIsDown('a') || keyIsDown('A')) {
      carX = carX - carSpeed;
    }

    if (keyIsDown(UP_ARROW) || keyIsDown('w') || keyIsDown('W')) {
      carY = carY - carSpeed;
    }

    if (keyIsDown(DOWN_ARROW) || keyIsDown('s') || keyIsDown('S')) {
      carY = carY + carSpeed;
    }

    // Begränsa bilens rörelse inom skärmen
    carX = constrain(carX, 75, width - 75 - carSize);
    carY = constrain(carY, 0, height - carSize * 2);

    // Rita motståndarbilen
    fill('red'); // Färg för motståndarbilen
    rect(enemyX, enemyY, enemySize, enemySize * 2, 4); // Form för motståndarbilen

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
    enemyY = enemyY + enemySpeed;

    // Flytta motståndarbilen nedåt - lila
    enemy2Y = enemy2Y + enemy2Speed;

    // Återställ motståndarbilen när den lämnar skärmen
    if (enemyY > height) {
      enemyY = -100; // Starta om ovanför skärmen
      enemyX = random(75, width - 75 - enemySize); // Slumpa ny horisontell position
    }

    // Återställ motståndarbilen när den lämnar skärmen - lila
    if (enemy2Y > height) {
      enemy2Y = -100; // Starta om ovanför skärmen
      enemy2X = random(75, width - 75 - enemy2Size); // Slumpa ny horisontell position
    }

    // Kollision
    if (
      carX + carSize > enemyX
      && carY + carSize * 2 > enemyY
      && carX < enemyX + enemySize
      && carY < enemyY + enemySize * 2
    ) {
      gameState = "GAMEOVER";
    }

    // Kollision - lila
    if (
      carX + carSize > enemy2X
      && carY + carSize * 2 > enemy2Y
      && carX < enemy2X + enemy2Size
      && carY < enemy2Y + enemy2Size * 2
    ) {
      gameState = "GAMEOVER";
    }

    // Kontrollera att bilarna inte krockar
    if (enemy2Y <= enemyY + carSize * 2 && enemy2X < enemyX + enemySize && enemy2X + enemy2Size > enemyX) {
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

    enemyX = floor(random(75, width - 75 - enemySize)); // Slumpmässig horisontell position
    enemyY = -100; // Startposition för motståndarbilen (y, utanför skärmen)

    enemy2X = floor(random(75, width - 75 - enemy2Size)); // Slumpmässig horisontell position
    enemy2Y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

    carX = floor(random(75, width - 75 - carSize)); // Slumpmässig horisontell position
    carY = 480;

    enemySpeed = 6; // Återställ hastigheten för motståndarbilen
    enemy2Speed = 8; // Återställ hastigheten för motståndarbilen - lila

    timeOfDay = 0; // Återställ tiden på dagen till dag
  }
}

/*
// Nollställ spelets grundvärden
function resetGame(){
  score = 0; // Återställ poängen när spelet startar om

  enemyX = floor(random(75, width - 75 - enemySize)); // Slumpmässig horisontell position
  enemyY = -100; // Startposition för motståndarbilen (y, utanför skärmen)

  enemy2X = floor(random(75, width - 75 - enemy2Size)); // Slumpmässig horisontell position
  enemy2Y = -100; // Startposition för motståndarbilen (y, utanför skärmen)

  carX = floor(random(75, width - 75 - carSize)); // Slumpmässig horisontell position
  carY = 480;
}
  */