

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
    if (!isSleeping) {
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
      other.loseType = "YOU CAN'T BEAT HIM WHILE HE'S ASLEEP THATS CHEATING";
      other.LoseCounter++;
      other.youLose = true;
      console.log("poop");
    }
  }
}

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
    } else if (this.type == "lava") {
      push();
      fill(0);
      textSize(10);
      text("this is lava it kills you", this.x + 98, this.y - 5);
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
      other.loseType =
        "you burned to death. I told you its lava I guess you just don't trust me...";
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
