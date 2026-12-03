class player {
  constructor(x, y, w, h, spd) {
    this.w = w;
    this.h = h;
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.xAcl = createVector(spd, 0);
    this.yAcl = createVector(0, spd);
    this.startX = x;
    this.startY = y;
    this.xDir;
    this.yDir;
    this.colliding = false;
    this.spd = spd;
    this.velocity = 0;
    this.isGrounded = true;
    this.JumpCounter = 0;
    this.LoseCounter = 0;
    this.youLose = false;
    this.firstLaunch = true;
    this.loseType = "You can't win";
  }

  PlayerMovement() {
    //this.vel.add(this.yAcl);
    this.pos.add(this.vel);
    //ad this.x += this.velocity;

    if (!this.colliding) {
      this.vel.add(this.yAcl);
      if (keyIsDown("a") || keyIsDown("A")) {
        this.vel.sub(this.xAcl);
      }
      if (keyIsDown("d") || keyIsDown("D")) {
        this.vel.add(this.xAcl);
      }
      // if (keyIsDown("w")) {
      //   this.vel.sub(this.yAcl);
      // }
      // if (keyIsDown("s")) {
      //   this.vel.add(this.yAcl);
      // }
    } else this.vel.set(0);
    if (keyIsDown(" ") && this.JumpCounter <= 5) {
      this.vel.y -= 5;
      this.JumpCounter++;
    }
    if (this.isGrounded) {
      this.JumpCounter = 0;
    }

    if (this.youLose) {
    }
    this.xDir = Math.sign(this.vel.x);
    this.yDir = Math.sign(this.vel.y);
    this.vel.mult(0.8);
    if (abs(this.vel.x) < 0.1) {
      this.vel.x = 0;
    }
    if (abs(this.vel.y) < 0.1) {
      this.vel.y = 0;
    }
  }
  PlayerRestart() { }

  playerUpdate() {
    this.PlayerMovement();

    push();
    fill(255, 0, 0);
    rect(this.pos.x, this.pos.y, this.w, this.h);
    pop();
    //this.y +=5
  }
}

class collider {
  constructor(x, y, w, h, type, number) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
    this.number = number;
    ColliderList.push(this);
  }

  colliderUpdate(other) {
    if (this.type == "floor") {
      push();
      fill(159, 212, 119);
      rect(this.x, this.y, this.w, this.h, 5);
      pop();
    } else if (this.type == "flag") {
      push();
      fill(50, 255, 0);
      rect(this.x, this.y, this.w, this.h);
      flagz.resize(this.w, this.h);
      image(flagz, this.x, this.y);
      pop();
    }
    else if (this.type == "lava") {
      push();
      fill(0);
      textSize(10);
      text("this is lava it kills you", this.x + 98, this.y - 5)
      fill(255, 179, 41);
      rect(this.x, this.y, this.w, this.h, 5);

      pop();
    }

    if (this.checkCollision(other) && this.type == "floor") {
      other.isGrounded = true;
    }

    if (this.checkCollision(other) && this.type == "flag" && this.number == 1) {
      if (!other.youLose) {
        other.LoseCounter++;
      }
      other.youLose = true;
      other.loseType = "thats the wrong flag dummy";
    }

    if (this.checkCollision(other) && this.type == "lava") {
      if (!other.youLose) {
        other.LoseCounter++;
      }
      other.youLose = true;
      other.loseType = "you burned to death. I told you its lava I guess you just don't trust me...";
    }
    this.checkMovementCollision(other);
  }

  checkCollision(other) {
    if (
      other.pos.x + other.w >= this.x &&
      other.pos.x <= this.x + this.w &&
      other.pos.y + other.h + 5 >= this.y &&
      other.pos.y <= this.y + this.h
    ) {
      return true;
    } else {
      return false;
    }
  }
  checkMovementCollision(other) {
    if (
      other.pos.x + other.w + other.vel.x >= this.x &&
      other.pos.x + other.vel.x <= this.x + this.w &&
      other.pos.y + other.h >= this.y &&
      other.pos.y <= this.y + this.h &&
      this.type == "floor"
    ) {
      other.vel.x = 0;
    }
    if (
      other.pos.x + other.w >= this.x &&
      other.pos.x <= this.x + this.w &&
      other.pos.y + other.h + other.vel.y >= this.y &&
      other.pos.y + other.vel.y <= this.y + this.h &&
      this.type == "floor"
    ) {
      other.vel.y = 0;
    }
  }
}

class turtle {
  constructor(x, y, w, h, other) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.startX = x;
    this.startY = y;
    this.isAlive = true;
  }

  turtleUpdate(other, flag) {
    push();
    fill(0, 255, 30);
    evilguy.resize(this.w + 50, this.h + 50);
    image(evilguy, this.x, this.y);
    //rrect(this.x, this.y, this.w, this.h);
    pop();
    if (!hour() == 0) {
      this.x += 0.1;
      if (dist(other.pos.x, other.pos.y, flag.x, flag.y) <= 150) {
        this.x = lerp(this.x, flag.x + 200, 0.1);
        this.x += 0.1;

        if (this.x >= flag.x && !other.youLose) {
          other.loseType = "I can't believe you lost to a turtle";
          other.LoseCounter++;
          other.youLose = true;
        }
      }
    }
    if (other.pos.x >= flag.x && !other.youLose) {
      other.loseType = "YOU CAN'T BEAT HIM WHILE HE'S ASLEEP THATS CHEATING"
      other.LoseCounter++;
      other.youLose = true;
      console.log("poop")
    }
  }
}

let p;
let c, c1;
let ColliderList = [];
let sky;

async function setup() {
  createCanvas(850, 700);

  if (!hour() == 0) {
    sky = await loadImage("assets/amazingbackgrundfortripplagame1.png");
  }
  else {
    sky = sky = await loadImage("assets/amazingbackgrundfortripplagame2.png");
  }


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

  push();
  noFill();
  rect(0, 0, width, height);
  pop();
  image(sky, 0, 0);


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

