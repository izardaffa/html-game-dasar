let myGamePiece;

function startGame() {
  myGameArea.start();
  myGamePiece = new component(30, 30, "red", 10, 120);
}

let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    this.canvas.style.cursor = "none";
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    // Game Update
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
    window.addEventListener("mousemove", function (e) {
      myGameArea.x = e.pageX;
      myGameArea.y = e.pageY;
    });
  },
  clear: function () {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },
};

function component(width, height, color, x, y) {
  this.width = width;
  this.height = height;
  // this.speedX = 0;
  // this.speedY = 0;
  this.x = x;
  this.y = y;

  this.update = function () {
    ctx = myGameArea.context;
    ctx.fillStyle = color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  };

  // this.newPos = function () {
  //   this.x += this.speedX;
  //   this.y += this.speedY;
  // };
}

function updateGameArea() {
  myGameArea.clear();

  // Keyboard Control
  // myGamePiece.speedX = 0;
  // myGamePiece.speedY = 0;
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x += -1;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x += 1;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y += -1;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y += 1;

  // Mouse Control
  if (myGameArea.x && myGameArea.y) {
    myGamePiece.x = myGameArea.x;
    myGamePiece.y = myGameArea.y;
  }

  // Component Update
  // myGamePiece.newPos();
  myGamePiece.update();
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
