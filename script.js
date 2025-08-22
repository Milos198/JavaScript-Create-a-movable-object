let theCircle = document.getElementById("circle");
let posX = 0;
let posY = 0;
let speed = 35;
let circleSize = theCircle.offsetWidth;

function updatePosition() {
  posX = Math.max(0, Math.min(posX, window.innerWidth - circleSize));
  posY = Math.max(0, Math.min(posY, window.innerHeight - circleSize));
  theCircle.style.transform = `translate(${posX}px, ${posY}px)`;
}

window.addEventListener("click", function (e) {
  posX = e.clientX - circleSize / 2;
  posY = e.clientY - circleSize / 2;
  updatePosition();
});

window.addEventListener("keydown", function (e) {
  switch (e.key) {
    case "ArrowUp":
      posY -= speed;
      break;
    case "ArrowDown":
      posY += speed;
      break;
    case "ArrowLeft":
      posX -= speed;
      break;
    case "ArrowRight":
      posX += speed;
      break;
    default:
      return;
  }
  updatePosition();
});
updatePosition();
