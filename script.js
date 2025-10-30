const frases = [
  "La ciencia es la poesía de la realidad. — Richard Dawkins",
  "En algún lugar, algo increíble está esperando ser descubierto. — Carl Sagan",
  "La paz no se logra por la fuerza, sino por el entendimiento. — Albert Einstein",
  "El avance científico es el camino más corto hacia un futuro justo y sostenible.",
  "El conocimiento compartido es la base de toda cooperación y progreso."
];

document.getElementById("btnFrase").addEventListener("click", () => {
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  document.getElementById("textoFrase").textContent = fraseAleatoria;
  document.getElementById("frase").scrollIntoView({ behavior: "smooth" });
});

// Partículas animadas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(246, 246, 59, 1)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(animate);
}
animate();

