// ===== BUTTERFLY ANIMATION =====
const canvas = document.getElementById('butterfly-canvas');
const ctx = canvas.getContext('2d');

let W, H;
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// മൗസ് പൊസിഷൻ ട്രാക്ക് ചെയ്യാൻ (script.js-ൽ നിന്നും ഇവിടെ നിന്നും ലഭിക്കും)
window.mouseX = window.innerWidth / 2;
window.mouseY = window.innerHeight / 2;
document.addEventListener('mousemove', (e) => {
  window.mouseX = e.clientX;
  window.mouseY = e.clientY;
});

class Butterfly {
  constructor(color, startX, startY, size) {
    this.color = color;
    this.x = startX;
    this.y = startY;
    this.size = size;
    this.angle = Math.random() * Math.PI * 2;
    this.speed = 0.8 + Math.random() * 0.6;
    this.wingPhase = Math.random() * Math.PI * 2;
    this.wingSpeed = 0.15 + Math.random() * 0.1;
    this.turnSpeed = 0.02;
    this.targetX = startX;
    this.targetY = startY;
    this.changeTarget();
  }

  changeTarget() {
    this.targetX = Math.random() * W;
    this.targetY = Math.random() * H;
    setTimeout(() => this.changeTarget(), 3000 + Math.random() * 4000);
  }

  update() {
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const targetAngle = Math.atan2(dy, dx);

    let angleDiff = targetAngle - this.angle;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    this.angle += angleDiff * this.turnSpeed;

    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;

    // മൗസ് ഉള്ള ഭാഗത്തേക്ക് ആകർഷിക്കപ്പെടാൻ (ഇതാണ് പുതിയ ഇഫക്റ്റ്)
    if (window.mouseX && window.mouseY) {
      const dxMouse = window.mouseX - this.x;
      const dyMouse = window.mouseY - this.y;
      this.x += dxMouse * 0.003; // മൗസിലേക്ക് വരാനുള്ള വേഗത (കൂട്ടിയാൽ വേഗത്തിൽ വരും)
      this.y += dyMouse * 0.003;
    }

    this.wingPhase += this.wingSpeed;

    // സ്ക്രീനിന് പുറത്തുപോകാതിരിക്കാൻ
    if (this.x < 0) this.x = 0;
    if (this.x > W) this.x = W;
    if (this.y < 0) this.y = 0;
    if (this.y > H) this.y = H;
  }

  draw() {
    const wing = Math.abs(Math.sin(this.wingPhase));
    const wingScale = 0.2 + wing * 0.8; 

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle + Math.PI / 2);

    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;
    ctx.globalAlpha = 0.85;

    // ഇടത് ചിറക്
    ctx.save();
    ctx.scale(wingScale, 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-this.size * 1.5, -this.size * 1.2, -this.size * 1.8, this.size * 0.5, 0, this.size * 0.5);
    ctx.bezierCurveTo(-this.size * 1.2, this.size * 0.8, -this.size * 0.5, this.size * 1.2, 0, this.size * 0.8);
    ctx.fill();
    ctx.strokeStyle = '#f8b500';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // വലത് ചിറക്
    ctx.save();
    ctx.scale(wingScale, 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(this.size * 1.5, -this.size * 1.2, this.size * 1.8, this.size * 0.5, 0, this.size * 0.5);
    ctx.bezierCurveTo(this.size * 1.2, this.size * 0.8, this.size * 0.5, this.size * 1.2, 0, this.size * 0.8);
    ctx.fill();
    ctx.strokeStyle = '#f8b500';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // ശരീരം
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2c2c2c';
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.1, this.size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // ആന്റിനകൾ
    ctx.strokeStyle = '#2c2c2c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -this.size * 0.5);
    ctx.quadraticCurveTo(-this.size * 0.3, -this.size * 0.9, -this.size * 0.4, -this.size * 1.1);
    ctx.moveTo(0, -this.size * 0.5);
    ctx.quadraticCurveTo(this.size * 0.3, -this.size * 0.9, this.size * 0.4, -this.size * 1.1);
    ctx.stroke();

    ctx.restore();
  }
}

const butterflies = [
  new Butterfly('#d4a5a5', W * 0.2, H * 0.3, 18),
  new Butterfly('#c9a96e', W * 0.8, H * 0.7, 16)
];

function animate() {
  ctx.clearRect(0, 0, W, H);
  butterflies.forEach(b => {
    b.update();
    b.draw();
  });
  requestAnimationFrame(animate);
}

animate();
// ===== CLICK FLOWERS =====
document.addEventListener('click', function(e) {
  const flower = document.createElement('div');
  flower.innerHTML = '🌸';
  flower.style.position = 'fixed';
  flower.style.left = e.clientX + 'px';
  flower.style.top = e.clientY + 'px';
  flower.style.fontSize = '30px';
  flower.style.pointerEvents = 'none';
  flower.style.zIndex = '99999';
  flower.style.transition = 'all 1s ease-out';
  
  document.body.appendChild(flower);
  
  setTimeout(() => {
    flower.style.transform = 'translateY(-50px) scale(1.5) rotate(180deg)';
    flower.style.opacity = '0';
  }, 10);
  
  setTimeout(() => flower.remove(), 1000);
});