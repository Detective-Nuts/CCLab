let p;
let c, c1;
let ColliderList = [];
let sky;
/// stuff from glorious moon sensei
let cam;
let bodyPose;
let poses = [];
let isSleeping;
let mic;
let level;

async function setup() {
  createCanvas(850, 700);

  if (hour() == 0) { isSleeping = true; }

  mic = new p5.AudioIn();

  mic.start();
  mic.disconnect();

  amplitude = new p5.Amplitude();
  mic.connect(amplitude);


  // access webcam
  cam = createCapture(VIDEO);
  cam.size(320, 240); // common webcam resolution
  cam.hide();

  // load model!
  bodyPose = await ml5.bodyPose();
  // start detection!
  bodyPose.detectStart(cam, gotPoses);

  sky = await loadImage("assets/amazingbackgrundfortripplagame1.png");
  sky2 = await loadImage("assets/amazingbackgrundfortripplagame2.png");



  evilguy = await loadImage("assets/tortoise.png");
  flagz = await loadImage("assets/Flag.png");
  bush = await loadImage("assets/bush.png")

  p = new player(-50, -20, 20, 20, 1);
  t = new turtle(-10, 0, 20, 20);
  l = new collider(230, -40, 200, 300, "lava")
  c1 = new collider(0, -25, 100, 100, "floor");
  c2 = new collider(150, -95, 100, 300, "floor");
  c3 = new collider(420, -95, 100, 300, "floor");
  c = new collider(-1600, 70, width + 1800, 600, "floor");
  f = new collider(800, 20, 50, 50, "flag", 2);
  s = new collider(-1500, 20, 50, 50, "flag", 1);

  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  bush.resize(50, 50)
}

function draw() {
  background(255);

  let level = amplitude.getLevel();

  if (level >= 0.009) {
    isSleeping = false;

    if (!p.youLose) {
      p.LoseCounter++;
    }
    p.youLose = true;
    p.loseType = "Your scream woke up and killed the turtle. You go to jail and lose";
  }



  push();
  noFill();
  rect(0, 0, width, height);
  pop();

  if (isSleeping) { image(sky2, 0, 0) }
  else { image(sky, 0, 0); }



  // Do not push/pop
  // This line of code should affect all drawing below
  ///
  translate(600 / 2 - p.pos.x, 800 / 2 - p.pos.y);
  //
  // This line translate the camera making the player always centered
  fill(0, 255, 0);
  image(bush, -80, 20)
  image(bush, 550, 20)
  image(bush, -160, 20)
  p.playerUpdate();
  p.isGrounded = false;
  t.turtleUpdate(p, f);

  for (let i = 0; i < ColliderList.length; i++) {
    ColliderList[i].colliderUpdate(p);
  }
  t.turtleUpdate(p, f);
  /////////////////
  //
  // Your other drawings here
  //

  if (p.LoseCounter >= 10) {
    image(cam, -200, -400);


    if (poses.length > 0) {
      let pose = poses[0];

      console.log()
      fill(255, 0, 0);
      circle(pose.nose.x - 200, pose.nose.y - 400, 20);
    }

  }



  fill(255);
  if (p.youLose) {
    drawResults(
      p.loseType,
      "you've lost " + p.LoseCounter + " times",
      "press R to try again!"
    );
  }

  if (p.firstLaunch) {
    drawResults(
      "You Can't Win",
      "All you have to do to win is beat the turtle. Good Luck.",
      "press r to start!"
    );
  }
}

function drawtitle() {
  console.log("goop");
}

function drawResults(String1, String2, String3) {
  rect(-790 + p.pos.x, -500 + p.pos.y, 5000, width);
  textAlign(CENTER, CENTER);
  fill(0);
  textFont("Courier New");
  textSize(25);
  text(String1, p.pos.x + 65, p.pos.y - 130, 160);
  text(String2, p.pos.x - 210, p.pos.y, 600);
  text(String3, p.pos.x + 95, p.pos.y + 120);
  if (keyIsDown("R") || keyIsDown("r")) {
    p.youLose = false;
    p.firstLaunch = false;
    p.pos.x = p.startX;
    p.pos.y = p.startY;
    t.x = t.startX;
    t.y = t.startY;
  }
}

function gotPoses(results) {
  poses = results;
}




