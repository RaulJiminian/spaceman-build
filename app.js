const canvas = document.getElementById("spaceman");
const ctx = canvas.getContext("2d");

// Order you want parts to appear:
const parts = [
  drawLeftArm,
  drawRightArm,
  drawTorso,
  drawLeftLeg,
  drawRightLeg,
  drawHead,
];

let wrongCount = 0;

// --- Main "render" function ---
// Clears canvas and redraws up to wrongCount parts.
function renderSpaceman() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Optional: draw a "ground" line so it feels anchored
  drawGround();

  // Draw the parts revealed so far
  for (let i = 0; i < wrongCount; i++) {
    parts[i]();
  }
}

// --- Button demo wiring ---
document.getElementById("wrong").addEventListener("click", () => {
  if (wrongCount < parts.length) {
    wrongCount++;
    renderSpaceman();
  }
});

document.getElementById("reset").addEventListener("click", () => {
  wrongCount = 0;
  renderSpaceman();
});

// Draw initial empty state
renderSpaceman();

/* =========================================================
   Drawing Helpers + Body Parts
   ========================================================= */

function drawGround() {
  ctx.beginPath();
  ctx.moveTo(40, 360);
  ctx.lineTo(260, 360);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#111";
  ctx.stroke();
}

// Common style: astronaut outline
function setOutline() {
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#111";
}

// Common fill for suit
function setSuitFill() {
  ctx.fillStyle = "#e8e8e8";
}

// Common accent color
function setAccentFill() {
  ctx.fillStyle = "#3bd16f"; // green-ish accent
}

// --------------------------------
// HEAD
// --------------------------------
function drawHead() {
  setOutline();
  setSuitFill();

  // Helmet outer
  ctx.beginPath();
  ctx.arc(150, 90, 55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Visor
  ctx.beginPath();
  ctx.ellipse(150, 95, 35, 25, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#111";
  ctx.fill();

  // Tiny highlight on visor
  ctx.beginPath();
  ctx.ellipse(138, 85, 10, 6, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fill();

  // Neck ring
  setOutline();
  ctx.beginPath();
  ctx.rect(120, 135, 60, 18);
  ctx.fillStyle = "#d8d8d8";
  ctx.fill();
  ctx.stroke();
}

// --------------------------------
// TORSO
// --------------------------------
function drawTorso() {
  setOutline();
  setSuitFill();

  // Body
  ctx.beginPath();
  ctx.roundRect(110, 155, 80, 110, 18);
  ctx.fill();
  ctx.stroke();

  // Chest panel
  ctx.beginPath();
  ctx.roundRect(130, 185, 40, 35, 8);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.stroke();

  // Buttons on panel
  ctx.fillStyle = "#ff4d4d";
  ctx.fillRect(136, 193, 8, 8);

  ctx.fillStyle = "#4da6ff";
  ctx.fillRect(148, 193, 8, 8);

  ctx.fillStyle = "#ffd24d";
  ctx.fillRect(160, 193, 8, 8);

  // Accent belt
  setAccentFill();
  ctx.beginPath();
  ctx.roundRect(110, 250, 80, 18, 8);
  ctx.fill();

  setOutline();
  ctx.stroke();
}

// --------------------------------
// LEFT ARM
// --------------------------------
function drawLeftArm() {
  setOutline();
  setSuitFill();

  // Upper arm
  ctx.beginPath();
  ctx.roundRect(75, 170, 35, 65, 18);
  ctx.fill();
  ctx.stroke();

  // Forearm (slightly angled feel by offset)
  ctx.beginPath();
  ctx.roundRect(65, 225, 40, 65, 18);
  ctx.fill();
  ctx.stroke();

  // Glove
  ctx.beginPath();
  ctx.roundRect(62, 282, 45, 28, 12);
  ctx.fillStyle = "#d0d0d0";
  ctx.fill();
  ctx.stroke();

  // Accent ring
  setAccentFill();
  ctx.beginPath();
  ctx.roundRect(78, 210, 25, 10, 5);
  ctx.fill();
}

// --------------------------------
// RIGHT ARM
// --------------------------------
function drawRightArm() {
  setOutline();
  setSuitFill();

  // Upper arm
  ctx.beginPath();
  ctx.roundRect(190, 170, 35, 65, 18);
  ctx.fill();
  ctx.stroke();

  // Forearm
  ctx.beginPath();
  ctx.roundRect(195, 225, 40, 65, 18);
  ctx.fill();
  ctx.stroke();

  // Glove
  ctx.beginPath();
  ctx.roundRect(195, 282, 45, 28, 12);
  ctx.fillStyle = "#d0d0d0";
  ctx.fill();
  ctx.stroke();

  // Accent ring
  setAccentFill();
  ctx.beginPath();
  ctx.roundRect(198, 210, 25, 10, 5);
  ctx.fill();
}

// --------------------------------
// LEFT LEG
// --------------------------------
function drawLeftLeg() {
  setOutline();
  setSuitFill();

  // Thigh
  ctx.beginPath();
  ctx.roundRect(120, 265, 30, 65, 16);
  ctx.fill();
  ctx.stroke();

  // Shin
  ctx.beginPath();
  ctx.roundRect(115, 325, 35, 55, 16);
  ctx.fill();
  ctx.stroke();

  // Boot
  ctx.beginPath();
  ctx.roundRect(105, 370, 55, 22, 12);
  ctx.fillStyle = "#d0d0d0";
  ctx.fill();
  ctx.stroke();

  // Knee pad accent
  setAccentFill();
  ctx.beginPath();
  ctx.roundRect(122, 295, 26, 12, 6);
  ctx.fill();
}

// --------------------------------
// RIGHT LEG
// --------------------------------
function drawRightLeg() {
  setOutline();
  setSuitFill();

  // Thigh
  ctx.beginPath();
  ctx.roundRect(150, 265, 30, 65, 16);
  ctx.fill();
  ctx.stroke();

  // Shin
  ctx.beginPath();
  ctx.roundRect(150, 325, 35, 55, 16);
  ctx.fill();
  ctx.stroke();

  // Boot
  ctx.beginPath();
  ctx.roundRect(145, 370, 55, 22, 12);
  ctx.fillStyle = "#d0d0d0";
  ctx.fill();
  ctx.stroke();

  // Knee pad accent
  setAccentFill();
  ctx.beginPath();
  ctx.roundRect(152, 295, 26, 12, 6);
  ctx.fill();
}
