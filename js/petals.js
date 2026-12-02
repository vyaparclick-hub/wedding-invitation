// ===== FLOATING PETALS =====
const petalsContainer = document.getElementById('petals-container');

function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (6 + Math.random() * 6) + 's';
  petal.style.animationDelay = Math.random() * 5 + 's';
  petal.style.width = (8 + Math.random() * 8) + 'px';
  petal.style.height = petal.style.width;
  petal.style.opacity = 0.4 + Math.random() * 0.4;

  // വ്യത്യസ്ത നിറങ്ങൾ
  const colors = ['#f5c6d0', '#e8a0b0', '#f0d5c8', '#d4a5a5', '#f5ede3'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  petal.style.background = `radial-gradient(circle, ${color}, ${color}dd)`;

  petalsContainer.appendChild(petal);

  // ആനിമേഷൻ കഴിഞ്ഞാൽ നീക്കം ചെയ്യുക
  setTimeout(() => petal.remove(), 15000);
}

// ഓരോ 800ms-ലും ഒരു ഇതൾ
setInterval(createPetal, 800);