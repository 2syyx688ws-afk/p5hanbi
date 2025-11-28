let t = 0;

function setup() {
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100);
  frameRate(30);
}

function draw() {
  let bgHue = (frameCount * 0.3) % 360;
  background(bgHue, 20, 95);

  t += 0.02;
  let bob = sin(frameCount * 0.05) * 5;

  let bodySize = 180 + 15 * sin(frameCount * 0.04);
  let headSize = 200 + 10 * sin(frameCount * 0.03);

  fill(40, 10, 100);
  ellipse(200, 250 + bob, bodySize, bodySize);

  fill(40, 10, 100);
  ellipse(200, 150 + bob, headSize, headSize);

  let earHue = (frameCount * 1.5) % 360;
  fill(earHue, 70, 100);
  ellipse(140, 80 + bob, 60, 60);

  fill(0, 0, 0);
  ellipse(260, 80 + bob, 60, 60);

  fill(0, 0, 0);
  ellipse(175, 150 + bob, 15, 15);
  ellipse(225, 150 + bob, 15, 15);
  ellipse(200, 170 + bob, 15, 15);

  fill(0, 0, 0);
  arc(200, 190 + bob, 40, 30, 0, PI);

  fill(0, 80, 100);
  arc(200, 195 + bob, 20, 20, 0, PI);

  let handHue = (frameCount * 2) % 360;
  fill(handHue, 90, 100);
  ellipse(110, 240 + bob, 60, 60);
  ellipse(290, 240 + bob, 60, 60);

  let footSize = 50 + 10 * sin(frameCount * 0.06);
  let footHue = (frameCount * 1.2) % 360;
  fill(footHue, 80, 100);
  ellipse(160, 330 + bob, footSize, footSize);
  ellipse(240, 330 + bob, footSize, footSize);

  let tailSize = 40 + 5 * sin(frameCount * 0.08);
  let tailHue = (frameCount * 3) % 360;
  fill(tailHue, 70, 100);
  ellipse(310, 280 + bob, tailSize, tailSize);

  let cx = 200;
  let cy = 200 + bob;
  for (let i = 0; i < 8; i++) {
    let angle = TWO_PI * i / 8 + t * 1.5;
    let r = 130 + 15 * sin(t * 3 + i);
    let sx = cx + cos(angle) * r;
    let sy = cy + sin(angle) * r;
    let dotHue = (bgHue + i * 30) % 360;
    fill(dotHue, 70, 100);
    let d = 12 + 6 * sin(t * 4 + i);
    ellipse(sx, sy, d, d);
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('abstract4', 10);
  }
}
