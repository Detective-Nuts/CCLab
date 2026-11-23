class player {
  constructor(x, y, w, h, spd) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.colliding = false;
    this.spd = spd;
    this.velocity = 0;
    this.isGrounded = false;
    this.JumpCounter = 0;
    this.LoseCounter = 0;
    this.youLose = false;
    this.firstLaunch = false;
  }

  PlayerMovement() {
    //ad this.x += this.velocity;

    if (keyIsDown("a")) {
      this.x -= 5;
    }
    if (keyIsDown("d")) {
      this.x += 5;
    }
    if (keyIsDown("w")) {
      this.y -= 5;
    }
    if (keyIsDown("s")) {
      this.y += 5;
    }
    if (keyIsDown(" ") && this.JumpCounter <= 30) {
      this.y -= 10;
      this.JumpCounter++;
    }
  }
  PlayerRestart() { }

  playerUpdate() {
    this.PlayerMovement();

    push();
    fill(255, 0, 0);
    rect(this.x, this.y, this.w, this.h);
    pop();
    //this.y +=5
  }
}

class collider {
  constructor(x, y, w, h, type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
  }

  colliderUpdate(other) {
    push();
    fill(0, 0, 255);
    rect(this.x, this.y, this.w, this.h);
    pop();

    if (
      other.x + other.w >= this.x &&
      other.x <= this.x + this.w &&
      other.y + other.h >= this.y &&
      other.y <= this.y + this.h &&
      this.type == "floor"
    ) {
    }

    if (
      other.x + other.w >= this.x &&
      other.x <= this.x + this.w &&
      other.y + other.h >= this.y &&
      other.y <= this.y + this.h &&
      this.type == "flag"
    ) {
    }

    // console.log(other.x)
  }
}

class turtle {
  constructor(x, y, w, h, other) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }
}

let p;
let c;
let ColliderList = [];

function setup() {
  createCanvas(600, 400);

  p = new player(0, 20, 20, 20, 5);
  c = new collider(0, 70, width, 70, "floor");
  f = new collider(0, -120, 50, 50, "flag");
  ColliderList.push(c);
  ColliderList.push(f);

  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}

function draw() {
  background(255);

  //console.log(keyIsDown())
  text("Double-click to save", -790 + p.x, -220 + p.y, 90);


  push()
  noFill();
  rect(0, 0, width, height);
  pop()

  // Do not push/pop
  // This line of code should affect all drawing below
  //
  translate(600 / 2 - p.x, 400 / 2 - p.y);
  //
  // This line translate the camera making the player always centered
  fill(0, 255, 0);
  p.playerUpdate();

  for (let i = 0; i < ColliderList.length; i++) {
    ColliderList[i].colliderUpdate(p);
  }
  //c.colliderUpdate(p);
  //f.colliderUpdate(p);

  /////////////////
  //
  // Your other drawings here
  //
  fill(255);
  if (p.youLose) {
    rect(-790 + p.x, -220 + p.y, 5000, width);
    textAlign(CENTER, CENTER);
    fill(0);
    textFont("Courier New");
    textSize(25);
    text("you're a loser! ", p.x - 25, p.y - 130, 90);
    text("you've lost " + p.LoseCounter + " times", p.x - 25, p.y, 90);
    text("press R to try again!", p.x + 10, p.y + 120);
    if (keyIsDown("R") || keyIsDown("r")) {
      p.youLose = false;
    }
  }

  if (p.firstLaunch) {
    fill(255)
    rect(-790 + p.x, -220 + p.y, 5000, width);
    textAlign(CENTER, CENTER);
    fill(0);
    textFont("Courier New");
    textSize(25);
    text("You can't win", p.x - 25, p.y - 130, 90);
    text("all you have to do to win is beat the turtle. Good Luck!", p.x - 25, p.y, 300);
    text("press R to try again!", p.x + 10, p.y + 120);
  }


  // rect(0, 70, width, 70);
  /////////////////
}
