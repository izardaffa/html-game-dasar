# Tutorial HTML Game

## Persiapan

Buat folder misal `html-game` lalu buat file `index.html`, `style.css`, dan `script.js`.

## Buat Canvas (Game Area)

Buka file `index.html`, tambahkan kode berikut:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Game</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body onload="startGame()">
    <script src="script.js"></script>
  </body>
</html>
```

Selanjutnya buka file `style.css`, lalu tambahkan kode berikut:

```css
canvas {
  border: 1px solid #d3d3d3;
  background-color: #f1f1f1;
  display: block;
}
```

Terakhir buka file `script.js`, lalu tambahkan kode berikut:

```js
function startGame() {
  myGameArea.start();
}

let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);
  },
};
```

Pada kode javascript di atas kita membuat **objek `myGameArea`** dan **fungsi `startGame()`** untuk memanggil **fungsi `start()`** milik `myGameArea`.

Fungsi `start()` akan membuat elemen `<canvas>` dan memasukkannya di `<body>` sebelum elemen pertama.

Buka `index.html` di web browser maka akan tampil seperti berikut:

![Game Area Canvas](assets/screenshoots/blank-canvas.png)

## Membuat Game Components (Player Character)

Selanjutnya kita akan mencoba membuat Game Components untuk Playable Character.

Buka file `script.js` lalu tambahkan beberapa kode berikut:

```js
// Tambahkan ini
let myGamePiece;

function startGame() {
  myGameArea.start();
  // Tambahkan ini
  myGamePiece = new component(30, 30, "red", 10, 120);
}

// Tambahkan ini
function component(width, height, color, x, y) {
  this.width = width;
  this.height = height;
  this.x = x;
  this.y = y;

  ctx = myGameArea.context;
  ctx.fillStyle = color;
  ctx.fillRect(this.x, this.y, this.width, this.height);
}
```

Kita baru saja membuat fungsi `component()` dan membuat component pertama kita dengan nama `myGamePiece`.

Jika kita lihat di web browser, sekarang tampilannya menjadi seperti berikut:

![Game Area with Component](assets/screenshoots/game-area-with-component.png)

Component tersebut belum bisa bergerak karena canvas hanya dimuat satu kali.

Supaya gambar pada canvas dapat bergerak, kita perlu menambahkan **interval** supaya gambar di canvas terus diupdate.

Tambahkan kode berikut pada `script.js`:

```js
let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    // Tambahkan ini
    this.interval = setInterval(updateGameArea, 20);
  },
  // Tambahkan ini
  clear: function () {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },
};

function component(width, height, color, x, y) {
  this.width = width;
  this.height = height;
  this.x = x;
  this.y = y;

  // Ubah menjadi seperti ini
  this.update = function () {
    ctx = myGameArea.context;
    ctx.fillStyle = color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  };
}

// Tambahkan ini
function updateGameArea() {
  myGameArea.clear();

  myGamePiece.update();
}
```

Tambahkan `myGamePiece.x++` pada `updateGameArea()` supaya component `myGamePiece` bergerak.

```js
function updateGameArea() {
  myGameArea.clear();

  // Tambahkan ini
  myGamePiece.x++;
  myGamePiece.update();
}
```

Jika kita lihat di web browser, kotak berwarna merah akan bergerak ke sebelah kanan karena koordinat x nya kita tambah 50 kali setiap detik.

Method `clear()` pada `myGameArea` diperlukan untuk menghapus canvas yang lama, jika tidak ada method `clear()` maka canvas akan meninggalkan jejak.

![Game Area with Component Traces](assets/screenshoots/game-area-with-component-traces.png)

kamu juga dapat menambahkan component dengan mengulang langkah ini.

## Game Control

Selanjutnya kita akan membuat component bergerak sesuai perintah kita.

### Menggunakan Keyboard

Kontrol menggunakan keyboard biasanya digunakan untuk game side-scrolling seperti Super Mario, Hollow Knight, atau Road Fighter Classic, dan semacamnya.

Untuk membuatnya tambahkan kode berikut pada `myGameArea`:

```js
let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    this.interval = setInterval(updateGameArea, 20);

    // Tambahkan ini
    // Keyboard Control
    window.addEventListener("keydown", function (e) {
      myGameArea.keys = myGameArea.keys || [];
      myGameArea.keys[e.keyCode] = true;
    });
    window.addEventListener("keyup", function (e) {
      myGameArea.keys[e.keyCode] = false;
    });
  },
  clear: function () {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },
};

function updateGameArea() {
  myGameArea.clear();

  // Tambahkan ini
  // Keyboard Control
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  myGamePiece.update();
}
```

Buka di web browser dan coba gerakkan component menggunakan **arrow key** pada keyboard.

Jika ingin menggunakan tombol yang lain, kamu dapat mengubah **key code** yang ada di `updateGameArea()`.

### Mouse Control

Selanjutnya kita akan mencoba menggerakkan component menggunakan mouse cursor.

Kontrol seperti ini biasanya digunakan untuk shooting game seperti Point Blank, CSGO, atau 'Game Pukul Tikus Tanah', dan game semacamnya yang membutuhkan mouse sebagai controllernya.

Untuk membuatnya ubah kode menjadi seperti berikut:

```js
let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    // Tambahkan ini
    this.canvas.style.cursor = "none";
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    this.interval = setInterval(updateGameArea, 20);

    // Komentari ini
    // Keyboard Control
    // window.addEventListener("keydown", function (e) {
    //   myGameArea.keys = myGameArea.keys || [];
    //   myGameArea.keys[e.keyCode] = true;
    // });
    // window.addEventListener("keyup", function (e) {
    //   myGameArea.keys[e.keyCode] = false;
    // });

    // Tambahkan ini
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

function updateGameArea() {
  myGameArea.clear();

  // Komentari ini
  // Keyboard Control
  // if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  // if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  // if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  // if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  // Tambahkan ini
  // Mouse Control
  if (myGameArea.x && myGameArea.y) {
    myGamePiece.x = myGameArea.x;
    myGamePiece.y = myGameArea.y;
  }

  myGamePiece.update();
}
```

Buka di web browser dan coba gerakkan kursor maka component akan bergerak mengikuti kursor mouse kita.

## Membuat Game Obstacles

Selanjutnya kita akan mencoba membuat Game Obstacles atau rintangan dalam game.

Untuk membuatnya tambahkan kode berikut ini:

```js
let myGamePiece;
// Tambahkan ini
let myObstacles = [];

function startGame() {
  myGamePiece = new component(30, 30, "red", 10, 120);
  // Tambahkan ini
  myObstacles = new component(10, 200, "green", 300, 120);

  myGameArea.start();
}

function updateGameArea() {
  myGameArea.clear();

  // Keyboard Control
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  myObstacles.x--;
  myObstacles.update();

  myGamePiece.update();
}
```

Untuk generate multi-obstacle tambahkan kode berikut:

```js
function startGame() {
  myGamePiece = new component(30, 30, "red", 10, 120);
  // Hapus ini
  myObstacles = new component(10, 200, "green", 300, 120);

  myGameArea.start();
}

let myGameArea = {
  canvas: document.createElement("canvas"),
  start: function () {
    this.canvas.width = 480;
    this.canvas.height = 270;
    this.context = this.canvas.getContext("2d");

    document.body.insertBefore(this.canvas, document.body.childNodes[0]);

    // Tambahkan ini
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
  },
  clear: function () {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  },
};

function updateGameArea() {
  // Tambahkan ini
  let x, y;

  myGameArea.clear();
  // Tambahkan ini
  myGameArea.frameNo++;

  // Keyboard Control
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  // Tambahkan ini
  if (myGameArea.frameNo == 1 || everyInterval(150)) {
    x = myGameArea.canvas.width;
    y = myGameArea.canvas.height - 200;

    myObstacles.push(new component(10, 200, "green", x, y));
  }
  // Ubah menjadi seperti ini
  for (let i = 0; i < myObstacles.length; i++) {
    myObstacles[i].x--;
    myObstacles[i].update();
  }

  myGamePiece.update();
}

// Tambahkan ini
function everyInterval(n) {
  if ((myGameArea.frameNo / n) % 1 == 0) return true;

  return false;
}
```

Untuk membuat obstacle dengan tinggi yang berbeda-beda ubah `updateGameArea()` menjadi seperti berikut:

```js
function updateGameArea() {
  let x, y;

  myGameArea.clear();
  myGameArea.frameNo++;

  // Keyboard Control
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  // Ubah menjadi seperti ini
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
  for (let i = 0; i < myObstacles.length; i++) {
    myObstacles[i].x--;
    myObstacles[i].update();
  }

  myGamePiece.update();
}
```

## Game Over Logic (Component Crash Logic)

Selanjutnya kita akan membuat logika Game Over jika component kita menabrak obstacle.

Untuk membuatnya tambahkan beberapa kode berikut pada `script.js`:

```js
let myGameArea = {
  ...
  // Tambahkan ini
  stop: function () {
    clearInterval(this.interval);
  },
};

function component(width, height, color, x, y) {
  ...

  // Tambahkan ini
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

  // Tambahkan ini
  for (let i = 0; i < myObstacles.length; i++) {
    if (myGamePiece.crashWith(myObstacles[i])) {
      myGameArea.stop();
      return;
    }
  }

  ...
}
```

Sekarang jika component menabrak obstacle maka `myGameArea.stop()` akan menghentikan interval yang mana juga akan menghentika permainan, dari sini kamu dapat menambahkan tampilan "Game Over" dengan tombol "Exit" dan "Try Again" misalnya dan lain sebagainya.

## Membuat Text Component

Selanjutnya kita akan membuat komponen berupa text untuk menghitung score.

Buka file `script.js` lalu tambahkan beberapa kode berikut:

```js
let myGamePiece;
let myObstacles = [];
// Tambahkan ini
let myScore

function startGame() {
  myGamePiece = new component(30, 30, "red", 10, 120);
  // Tambahkan ini
  myScore = new component("30px", "Consolas", "black", 280, 40, "text");

  myGameArea.start();
}

// Ubah menjadi seperti ini
function component(width, height, color, x, y, type) {
  // Tambah ini
  this.type = type;
  this.width = width;
  this.height = height;
  this.x = x;
  this.y = y;

  // Ubah menjadi seperti ini
  this.update = function () {
    ctx = myGameArea.context;

    if (this.type == "text") {
      ctx.font = this.width + " " + this.height;
      ctx.fillStyle = color;
      ctx.fillText(this.text, this.x, this.y);
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  };

  ...
}

function updateGameArea() {
  ...

  // Tambahkan ini
  myScore.text = "SCORE: " + myGameArea.frameNo;
  myScore.update();
}
```

Buka di web browser dan tampilannya akan menjadi seperti berikut:

![Game Area with Text Component](assets/screenshoots/game-area-with-text-component.png)

Selain untuk menampilkan score, kamu juga bisa menggunakan metode ini untuk menampilkan nama player, tingkat kesulitan, status karakter, dan lain sebagainya.

## Menggunakan Gambar untuk Component

Selanjutnya kita akan coba membuat component menggunakan gambar.

Buka file `script.js` lalu tambahkan beberapa kode berikut:

```js
function startGame() {
  // Ubah menjadi seperti ini
  myGamePiece = new component(30, 30, "man-walking.png", 10, 120, "image");
  myScore = new component("30px", "Consolas", "black", 280, 40, "text");

  myGameArea.start();
}

function component(width, height, color, x, y, type) {
  this.type = type;
  // Tambahkan ini
  if (type == "image") {
    this.image = new Image();
    this.image.src = "assets/img/" + color;
  }
  this.width = width;
  this.height = height;
  this.x = x;
  this.y = y;

  this.update = function () {
    ctx = myGameArea.context;

    if (this.type == "text") {
      ctx.font = this.width + " " + this.height;
      ctx.fillStyle = color;
      ctx.fillText(this.text, this.x, this.y);
      // Tambahkan ini
    } else if (this.type == "image") {
      ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  };
}
```

> Download assets gambarnya di [sini](assets/img/)

Buka di web browser maka tampilannya akan menjadi seperti berikut:

![Game Area with Image Component](assets/screenshoots/game-area-with-image-component.png)

Kita juga bisa merubah gambarnya, misal gambar akan berubah ketika `myGamePiece` bergerak.

Untuk melakukannya tambahkan beberapa kode berikut:

```js
function updateGameArea() {
  ...

  // Keyboard Control
  if (myGameArea.keys && myGameArea.keys[37]) myGamePiece.x--;
  if (myGameArea.keys && myGameArea.keys[39]) myGamePiece.x++;
  if (myGameArea.keys && myGameArea.keys[38]) myGamePiece.y--;
  if (myGameArea.keys && myGameArea.keys[40]) myGamePiece.y++;

  // Tambahkan ini
  if (myGameArea.keys && myGameArea.keys[37]) {
    myGamePiece.image.src = "assets/img/man-standing.png";
  } else {
    myGamePiece.image.src = "assets/img/man-walking.png";
  }

  ...
}
```

Buka di web browser maka jika kita menekan "Arrow Left Key" pada keyboard gambarnya akan menjadi seperti berikut:

![Game Area with Changed Image Component](assets/screenshoots/game-area-with-changed-image-component.png)

Terakhir kita akan mencoba membuat gambar latar belakang.

Untuk melakukannya tambahkan beberapa kode berikut:

```js
let myGamePiece;
let myObstacles = [];
let myScore;
// Tambahkan ini
let myBackground;

function startGame() {
  myGamePiece = new component(30, 30, "man-walking.png", 10, 120, "image");
  myScore = new component("30px", "Consolas", "black", 280, 40, "text");
  // Tambahkan ini
  myBackground = new component(480, 270, "background.png", 0, 0, "image");

  myGameArea.start();
}

function updateGameArea() {
  ...

  // Tambahkan ini
  myBackground.update();

  for (let i = 0; i < myObstacles.length; i++) {
    myObstacles[i].x--;
    myObstacles[i].update();
  }

  ...
}
```

> Download assets gambarnya di [sini](assets/img/)

Buka di web browser maka tampilannya akan menjadi seperti berikut:

![Game Area with Background](assets/screenshoots/game-area-with-background.png)

Kita juga bisa membuat latar belakangnya bergerak.

Untuk melakukannya tambahkan beberapa kode berikut:

```js
function startGame() {
  myGamePiece = new component(30, 30, "man-walking.png", 10, 120, "image");
  myScore = new component("30px", "Consolas", "black", 280, 40, "text");
  // Ubah menjadi seperti ini
  myBackground = new component(480, 270, "background.png", 0, 0, "background");

  myGameArea.start();
}

function component(width, height, color, x, y, type) {
  this.type = type;
  // Ubah menjadi seperti ini
  if (this.type == "image" || this.type == "background") {
    this.image = new Image();
    this.image.src = "assets/img/" + color;
  }
  this.width = width;
  this.height = height;
  this.x = x;
  this.y = y;

  this.update = function () {
    ctx = myGameArea.context;

    if (this.type == "text") {
      ctx.font = this.width + " " + this.height;
      ctx.fillStyle = color;
      ctx.fillText(this.text, this.x, this.y);
    // Ubah menjadi seperti ini
    } else if (this.type == "image" || this.type == "background") {
      ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
      if (this.type == "background") {
        ctx.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
      }
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  };

  ...
}

function updateGameArea() {
  ...

  // Tambahkan ini
  myBackground.x--;
  if (myBackground.x == -myBackground.width) {
    myBackground.x = 0;
  }
  myBackground.update();

  for (let i = 0; i < myObstacles.length; i++) {
    myObstacles[i].x--;
    myObstacles[i].update();
  }

  ...
}
```

Untuk mempelajari lebih lanjut dapat mengunjungi halaman [HTML Game W3Schools](https://www.w3schools.com/graphics/game_intro.asp).

> Referensi: [W3Schools](https://www.w3schools.com/graphics/game_intro.asp)
