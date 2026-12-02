const particlesContainer = document.getElementById('particles-container');

function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'golden-particle';
  
  // റാൻഡം സൈസ് (2px മുതൽ 5px വരെ)
  const size = Math.random() * 3 + 2;
  particle.style.width = size + 'px';
  particle.style.height = size + 'px';
  
  // റാൻഡം പൊസിഷൻ
  particle.style.left = Math.random() * 100 + 'vw';
  
  // റാൻഡം സ്പീഡ് (5s മുതൽ 12s വരെ)
  const duration = Math.random() * 7 + 5;
  particle.style.animationDuration = duration + 's';
  
  // റാൻഡം ഡിലേ
  particle.style.animationDelay = Math.random() * 5 + 's';

  particlesContainer.appendChild(particle);

  // ആനിമേഷൻ കഴിഞ്ഞാൽ ഡിലീറ്റ് ചെയ്യുക
  setTimeout(() => particle.remove(), duration * 1000 + 5000);
}

// ഓരോ 400ms-ലും പുതിയ പാർട്ടിക്കിൾ
setInterval(createParticle, 400);