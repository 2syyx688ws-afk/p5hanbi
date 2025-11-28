

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  fill(255, 220, 180);
  ellipse(300, 200, 180, 220);

  fill(50);
  arc(300, 150, 200, 180, PI, TWO_PI);

  fill(255);
  ellipse(260, 190, 40, 25);
  ellipse(340, 190, 40, 25);
  
  fill(0);
  ellipse(260, 190, 15, 15);
  ellipse(340, 190, 15, 15);

  stroke(0);
  strokeWeight(4);
  line(240, 170, 280, 170);
  line(320, 170, 360, 170);
  noStroke();

  fill(230, 180, 140);
  triangle(295, 210, 305, 210, 300, 230);

  fill(255, 80, 100);
  arc(300, 250, 60, 40, 0, PI);

  noFill();
  stroke(0);
  strokeWeight(3);
  ellipse(260, 190, 50, 40);
  ellipse(340, 190, 50, 40);
  line(285, 190, 315, 190);
  noStroke();

  fill(255, 220, 180);
  ellipse(210, 200, 30, 40);
  ellipse(390, 200, 30, 40);

  fill(200, 200, 0);
  ellipse(210, 220, 10, 10);
  ellipse(390, 220, 10, 10);
}