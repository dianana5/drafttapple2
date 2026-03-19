
let daCardOne = false;
let daCardTwo = false;
let daCardThree = false;
let daCardFour = false;

// click sound
var clickButton;

function preload(){
  clickButton = loadSound ("sounds/mouseclicking.mp3");
}


function setup() {

  createCanvas(500, 700);
  // createCanvas (1080, 1920)


}


function draw() {

background ('#022873');

 // THE TAPPLE ALL
 
 // - bottom blue CIRCLE
 
fill ('#0678BF');
strokeWeight (0);

circle (250, 470, 310);

// - black top CIRCLE

fill ('#505151');
strokeWeight (0);

circle (250, 470, 220);

// - top blue CIRCLE

fill ('#0678BF');
strokeWeight (0);

circle (250, 470, 150);

// - grey button CIRCLE

fill (200);
stroke ('#3B3E40');
strokeWeight (0);

circle (250, 470, 100);

// THE BLUE TEETH

fill ('#0678BF');

strokeWeight (2);

rect(311, 430, 65, 30, 13);


rect(114, 430, 65, 30, 13);

rect(230, 330, 35, 65, 13);

// the blue teeth that are tilted
push();
translate(200, 510);
rotate(QUARTER_PI / 2);
rect(0, 0, 34, 64, 13);
pop();

push();
translate (269, 525);
rotate(-QUARTER_PI / 2);
rect(0, 0, 33, 60, 13);
pop();

// THE LETTER BUTTONS 

fill ('#505151');
strokeWeight (0);

// right top
push();
translate(370, 320);
rotate(QUARTER_PI);
rect(0, 0, 55, 64, 8);
pop();

// W
push();
fill('white');
textSize(35);
translate (355, 370);
rotate(QUARTER_PI);
text('W',0,0);
pop();

// right bottom
push();
translate(380, 520);
rotate(QUARTER_PI);
rect(0, 0, 64, 55, 8);
pop();

// T
push();
fill('white');
textSize(35);
translate (390, 570);
rotate(QUARTER_PI / -1);
text('T',0,0);
pop();

// bottom left
push();
translate(120, 520);
rotate(QUARTER_PI);
rect(0, 0, 55, 64, 8);
pop();

// D
push();
fill('white');
textSize(35);
translate (110, 570);
rotate(QUARTER_PI);
text('D',0,0);
pop();

// top left
push();
translate(135, 315);
rotate(QUARTER_PI);
rect(0, 0, 64, 55, 8);
pop();

// R
push();
fill('white');
textSize(35);
translate (150, 365);
rotate(QUARTER_PI / -1);
text('R',0,0);
pop();

// INFO CARDS 
if (daCardOne){

  fill ('#080B0D');
  rect (180, 160, 140, 140);

  fill('#88C9F2');
  arc(250, 300, 140, 120, PI, 0);

  fill (200);
  arc(250, 160, 140, 120, 0, PI);

  textSize(17);
  fill ('#505151');
  textFont("Bungee");

  // top
  text('My House', 250, 190);

  //bottom
  push();
  translate (250, 270);
  rotate(PI);
  text('WHERE?',0,0);
  pop();
}

if (daCardTwo){

  fill ('#080B0D');
  rect (180, 160, 140, 140);

  fill('#88C9F2');
  arc(250, 300, 140, 120, PI, 0);

  fill (200);
  arc(250, 160, 140, 120, 0, PI);

  textSize(17);
  fill ('#505151');
  textFont("Bungee");

  // top
  text('7:00PM', 250, 190);

  //bottom
  push();
  translate (250, 270);
  rotate(PI);
  text('TIME?',0,0);
  pop();
}

if (daCardThree){

  fill ('#080B0D');
  rect (180, 160, 140, 140);

  fill('#88C9F2');
  arc(250, 300, 140, 120, PI, 0);

  fill (200);
  arc(250, 160, 140, 120, 0, PI);

  textSize(17);
  fill ('#505151');
  textFont("Bungee");

  // top
  text('March 21st', 250, 190);

  //bottom
  push();
  translate (250, 270);
  rotate(PI);
  text('DATE?',0,0);
  pop();
}

if (daCardFour){

  fill ('#080B0D');
  rect (180, 160, 140, 140);

  fill('#88C9F2');
  arc(250, 300, 140, 120, PI, 0);

  fill (200);
  arc(250, 160, 140, 120, 0, PI);

  textSize(17);
  fill ('#505151');
  textFont("Bungee");

  // top
  text('Text me', 250, 190);

  //bottom
  push();
  translate (250, 270);
  rotate(PI);
  text('RSVP?',0,0);
  pop();
}


// Tapple Party TEXT

  textSize(45);
  fill ('#F2C744');
  textFont("Bungee");
  textAlign(CENTER);
  text('Tapple Party', 250, 90);

// little TEXT information 

textSize(15);
textFont ("Averia Serif Libre");
textAlign(CENTER);
text ('You have been summoned! Please join me for game night', 250, 120);

text ('Click on the letters to find info about the party!', 250, 145);
}

function mousePressed(){
  // right top
  if (dist(mouseX, mouseY, 370, 320)< 60){
    daCardOne = true;
    daCardTwo = false;
    daCardThree = false;
    daCardFour = false;
    clickButton.play();
  }
// right bottom
  if (dist(mouseX, mouseY, 380, 520)< 60){
    daCardTwo = true;
    daCardOne = false;
    daCardThree = false;
    daCardFour = false;
    clickButton.play();
  }

  // bottom left
  if (dist(mouseX, mouseY, 120, 520)< 60){
    daCardThree = true;
    daCardOne = false;
    daCardTwo = false;
    daCardFour = false;
    clickButton.play();
  }

  // top left
  if (dist(mouseX, mouseY, 135, 315)< 60){
    daCardFour = true;
    daCardOne = false;
    daCardTwo = false;
    daCardThree = false;
    clickButton.play();
  }

}