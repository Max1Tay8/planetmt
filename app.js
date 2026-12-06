const canvas = document.getElementById("solarSystem");
const ctx = canvas.getContext("2d");

const planetCountInput = document.getElementById("planetCount");
const planetCountValue = document.getElementById("planetCountValue");
const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");

const colors = [
  "#b8c0cc", "#e8b563", "#4f8fd6", "#d96a4a",
  "#d8b48a", "#e5c07b", "#7fd4e0", "#6d8ff5",
  "#c58ee8", "#7ee08a", "#f08f9d", "#f2d16b"
];

let planetCount = Number(planetCountInput.value);
let speed = Number(speedInput.value);
let paused = false;
let planets = [];

function createPlanets(count) {
  planets = Array.from({ length: count }, (_, index) => ({
    radius: 5 + index * 1.1,
    orbit: 70 + index * 48,
    speed: 0.012 / Math.sqrt(index + 1),
    color: colors[index % colors.length],
    angle: Math.random() * Math.PI * 2
  }));
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = width * (600 / 900);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawStars() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  for (let i = 0; i < 120; i++) {
    const x = (i * 137.5) % canvas.clientWidth;
    const y = (i * 83.7) % canvas.clientHeight;
    ctx.fillRect(x, y, 1.4, 1.4);
  }
}

function drawSun(centerX, centerY) {
  const glow = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 52);
  glow.addColorStop(0, "#fff4b8");
  glow.addColorStop(0.35, "#ffbe3d");
  glow.addColorStop(1, "rgba(255, 160, 0, 0)");

  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffcf4a";
  ctx.beginPath();
  ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlanets(centerX, centerY) {
  planets.forEach(planet => {
    const x = centerX + Math.cos(planet.angle) * planet.orbit;
    const y = centerY + Math.sin(planet.angle) * planet.orbit;

    ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, planet.orbit, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = planet.color;
    ctx.beginPath();
    ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function update() {
  if (!paused) {
    planets.forEach(planet => {
      planet.angle += planet.speed * speed;
    });
  }
}

function render() {
  resizeCanvas();
  const centerX = canvas.clientWidth / 2;
  const centerY = canvas.clientHeight / 2;

  drawStars();
  drawSun(centerX, centerY);
  drawPlanets(centerX, centerY);
}

function loop() {
  update();
  render();
  requestAnimationFrame(loop);
}

planetCountInput.addEventListener("input", () => {
  planetCount = Number(planetCountInput.value);
  planetCountValue.textContent = planetCount;
  createPlanets(planetCount);
});

speedInput.addEventListener("input", () => {
  speed = Number(speedInput.value);
  speedValue.textContent = speed.toFixed(1) + "×";
});

pauseButton.addEventListener("click", () => {
  paused = !paused;
  pauseButton.textContent = paused ? "Continue" : "Pause";
});

resetButton.addEventListener("click", () => {
  planetCountInput.value = 8;
  speedInput.value = 1;
  planetCount = 8;
  speed = 1;
  paused = false;
  pauseButton.textContent = "Pause";
  planetCountValue.textContent = "8";
  speedValue.textContent = "1.0×";
  createPlanets(planetCount);
});

window.addEventListener("resize", render);

createPlanets(planetCount);
render();
loop();
