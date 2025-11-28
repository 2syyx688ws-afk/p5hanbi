 let mouthOpen = false;
let headOffset = 0;
let headDirection = 1;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(255, 192, 203);

  fill(0);
  ellipse(300 + headOffset, 140, 230, 260);
  ellipse(200 + headOffset, 200, 50, 300, 150);

  fill(255, 220, 180);
  ellipse(300, 200, 180, 220);
  ellipse(210, 200, 30, 40);
  ellipse(390, 200, 30, 40);

  fill(200, 200, 0);
  ellipse(210, 220, 10, 10);
  ellipse(390, 220, 10, 10);

  fill(255);
  ellipse(260, 190, 40, 25);
  ellipse(340, 190, 40, 25);

  fill(0);
  ellipse(260, 190, 15, 15);
  ellipse(340, 190, 15, 15);

  fill(230, 180, 140);
  triangle(295, 210, 305, 210, 300, 230);

  fill(255, 80, 100);
  if (mouthOpen) {
    arc(300, 250, 60, 60, 0, PI);
  } else {
    arc(300, 250, 60, 30, 0, PI);
  }

  noFill();
  stroke(0);
  strokeWeight(3);
  ellipse(260, 190, 50, 40);
  ellipse(340, 190, 50, 40);
  line(285, 190, 315, 190);
  noStroke();

  headOffset += headDirection * 0.5;
  if (headOffset > 10 || headOffset < -10) {
    headDirection *= -1;
  }
}

function mousePressed() {
  mouthOpen = !mouthOpen;
}

function keyPressed() {
  if (key === ' ') {
    headOffset = 10;
  }


  if (key === 'R' || key === 'r') {
    console.log('🎥 GIF 저장 시작!');
    saveGif('hanbi', 10);
  }
}

