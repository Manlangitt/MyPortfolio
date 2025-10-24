// 🌙 DAY/NIGHT TOGGLE
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

function setTheme(mode) {
  body.className = mode;
  localStorage.setItem("theme", mode);
  themeToggle.textContent = mode === "night" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const current = body.classList.contains("night") ? "day" : "night";
  setTheme(current);
});

window.onload = () => {
  const saved = localStorage.getItem("theme") || "day";
  setTheme(saved);
};

// 🖋 TYPEWRITER EFFECT
const text = "I’m a Web Developer, Designer, and Game Creator!";
let index = 0;
const speed = 70;
const typewriter = document.getElementById("typewriter");

function typeEffect() {
  if (index < text.length) {
    typewriter.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  }
}

window.addEventListener("load", typeEffect);

// 🎇 LIVE BACKGROUND PARTICLES
const canvas = document.getElementById("live-bg");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 1,
    speedX: Math.random() * 0.8 - 0.4,
    speedY: Math.random() * 0.8 - 0.4,
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = body.classList.contains("night") ? "white" : "black";
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
  });
  requestAnimationFrame(animateParticles);
}

animateParticles();

// ✨ SMOOTH RELOAD EFFECT
window.addEventListener("beforeunload", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.6s";
});
