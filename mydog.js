function setup() {
  createCanvas(400, 400); 
}
function draw() 
  background(200);
  background(255, 248, 220);
  //background(red ,green , blue )
  //draw the circle (for the head)
  fill(235, 196, 196)
  circle(150, 200, 100);
  fill(235, 196, 196)
  ellipse(250, 250, 200, 80);
  rect(170, 270, 15, 55, 20); //front left leg
  rect(280, 270, 15, 55, 20); //back left leg
  rect(200, 280, 15, 40, 20); //front right leg
  rect(310, 270, 15, 40, 20);
  triangle(180, 160, 170, 120, 160, 160);
  triangle(140, 160, 130, 120, 120, 160);
  fill("black")
  circle(130, 200, 30);
  fill("white")
  