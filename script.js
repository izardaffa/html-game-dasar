let myGamePiece;
let myObstacles = [];
let myScore;
let myBackground;

function startGame() {
  myGamePiece = new component(30, 30, "man-walking.png", 10, 120, "image");
  myScore = new component("30px", "Consolas", "black", 280, 40, "text");
  myBackground = new component(480, 270, "background.png", 0, 0, "background");

  myGameArea.start();
}

let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    // this.canvas.style.cursor = "none";
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    // Game Update
    this.frameNo = 0;
    this.interval = setInterval(updateGameArea, 20);

    // Keyboard Control
    window.addEventListener("keydown", function (e) {
      myGameArea.keys = myGameArea.keys || [];
      myGameArea.keys[e.keyCode] = true;
    });
    window.addEventListener("keyup", function (e) {
      myGameArea.keys[e.keyCode] = false;
    });

    // Mouse Control
    // window.addEventListener("mousemove", function (e) {
    //   myGameArea.x = e.pageX;
    //   myGameArea.y = e.pageY;
    // });
  },
  clear: function () {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },
  stop: function () {
    clearInterval(this.interval);
  },
};

function component(width, height, color, x, y, type) {
  this.type = type;
  if (this.type == "image" || this.type == "background") {
    this.image = new Image();
    this.image.src = "assets/img/" + color;
  }
  this.width = width;
  this.height = height;
  // this.speedX = 0;
  // this.speedY = 0;
  this.x = x;
  this.y = y;

  this.update = function () {
    ctx = myGameArea.context;

    if (this.type == "text") {
      ctx.font = this.width + " " + this.height;
      ctx.fillStyle = color;
      ctx.fillText(this.text, this.x, this.y);
    } else if (this.type == "image" || this.type == "background") {
      ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
      if (this.type == "background") {
        ctx.drawImage(
          this.image,
          this.x + this.width,
          this.y,
          this.width,
          this.height,
        );
      }
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  };

  // this.newPos = function () {
  //   this.x += this.speedX;
  //   this.y += this.speedY;
  // };

  this.crashWith = function (otherObj) {
    let myLeft = this.x;
    let myRight = this.x + this.width;
    let myTop = this.y;
    let myBottom = this.y + this.height;
    let otherLeft = otherObj.x;
    let otherRight = otherObj.x + otherObj.width;
    let otherTop = otherObj.y;
    let otherBottom = otherObj.y + otherObj.height;

    let crash = true;

    if (
      myBottom < otherTop ||
      myTop > otherBottom ||
      myRight < otherLeft ||
      myLeft > otherRight
    ) {
      crash = false;
    }

    return crash;
  };
}

function updateGameArea() {
  let x, y;

  for (let i = 0; i < myObstacles.length; i++) {
    if (myGamePiece.crashWith(myObstacles[i])) {
      myGameArea.stop();
      return;
    }
  }

  myGameArea.clear();
  myGameArea.frameNo++;

  // Keyboard Control
  // myGamePiece.speedX = 0;
  // myGamePiece.speedY = 0;
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  if (myGameArea.keys && myGameArea.keys[37]) {
    myGamePiece.image.src = "assets/img/man-standing.png";
  } else {
    myGamePiece.image.src = "assets/img/man-walking.png";
  }

  // Mouse Control
  // if (myGameArea.x && myGameArea.y) {
  //   myGamePiece.x = myGameArea.x;
  //   myGamePiece.y = myGameArea.y;
  // }

  if (myGameArea.frameNo == 1 || everyInterval(150)) {
    x = myGameArea.canvas.width;
    minHeight = 20;
    maxHeight = 200;
    height = Math.floor(
      Math.random() * (maxHeight - minHeight + 1) + minHeight,
    );
    minGap = 50;
    maxGap = 200;
    gap = Math.floor(Math.random() * (maxGap - minGap + 1) + minGap);
    myObstacles.push(new component(10, height, "green", x, 0));
    myObstacles.push(
      new component(10, x - height - gap, "green", x, height + gap),
    );
  }

  // Component Update
  myBackground.x--;
  if (myBackground.x == -myBackground.width) {
    myBackground.x = 0;
  }
  myBackground.update();

  for (let i = 0; i < myObstacles.length; i++) {
    myObstacles[i].x--;
    myObstacles[i].update();
  }

  // myGamePiece.newPos();
  // myGamePiece.x++;
  myGamePiece.update();

  myScore.text = "SCORE: " + myGameArea.frameNo;
  myScore.update();
}

function everyInterval(n) {
  if ((myGameArea.frameNo / n) % 1 == 0) return true;

  return false;
}

// function moveup() {
//   myGamePiece.speedY -= 1;
// }

// function movedown() {
//   myGamePiece.speedY += 1;
// }

// function moveleft() {
//   myGamePiece.speedX -= 1;
// }

// function moveright() {
//   myGamePiece.speedX += 1;
// }

// function stopmove() {
//   myGamePiece.speedX = 0;
//   myGamePiece.speedY = 0;
// }
