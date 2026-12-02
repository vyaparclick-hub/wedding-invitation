// ===== 1. TYPEWRITER EFFECT =====
function typeWriter(elementId, text, speed = 100) {
  const element = document.getElementById(elementId);
  if(!element) return;
  
  element.textContent = ''; 
  let i = 0;
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// ===== 2. ENVELOPE OPENING =====
const envelopeScreen = document.getElementById('envelope-screen');
const envelope = document.querySelector('.envelope');
const waxSeal = document.getElementById('wax-seal');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');

let opened = false;

function openEnvelope() {
  if (opened) return;
  opened = true;

  if(waxSeal) waxSeal.classList.add('break');

  setTimeout(() => {
    if(envelope) envelope.classList.add('open');
  }, 400);

  setTimeout(() => {
    if (bgMusic) {
      bgMusic.volume = 0.4;
      bgMusic.play().catch(() => {});
    }
  }, 1000);

  setTimeout(() => {
    if(envelopeScreen) envelopeScreen.classList.add('fade-out');
    if(mainContent) mainContent.classList.remove('hidden');
    window.scrollTo(0, 0);
    
    // ടൈപ്പിംഗ് എഫക്റ്റ് ഇവിടെ തുടങ്ങുന്നു
    setTimeout(() => {
      typeWriter('typewriter-date', '28 December 2026', 100);
      setTimeout(() => {
        typeWriter('typewriter-location', 'Ramada By Wyndham, Kochi', 60);
      }, 1500);
    }, 500);

  }, 1800);
}

if (envelopeScreen) {
  envelopeScreen.addEventListener('click', openEnvelope);
}

// ===== 3. COUNTDOWN =====
const weddingDate = new Date('2026-12-28T11:30:00+05:30').getTime();

function updateCountdown() {
  const daysEl = document.getElementById('days');
  if (!daysEl) return; // gallery.html-ൽ ഇത് ഇല്ലാത്തതിനാൽ

  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (diff <= 0) {
    daysEl.textContent = '0';
    document.getElementById('hours').textContent = '0';
    document.getElementById('minutes').textContent = '0';
    document.getElementById('seconds').textContent = '0';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  daysEl.textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

if (document.getElementById('days')) {
  setInterval(updateCountdown, 1000);
  updateCountdown();
}

// ===== 4. ADD TO CALENDAR =====
const calendarBtn = document.getElementById('add-to-calendar');
if (calendarBtn) {
  calendarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('calendar-popup').classList.add('active');
  });
}

function closeCalendar() {
  document.getElementById('calendar-popup').classList.remove('active');
}

function downloadICS() {
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20261228T113000
DTEND:20261228T160000
SUMMARY:Maya & Arjun's Wedding
LOCATION:Ramada By Wyndham, Kumbalam, Panangad, Kochi, Kerala
DESCRIPTION:Join us for our wedding celebration!
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  closeCalendar();
}

// ===== 5. SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        entry.target.style.transitionDelay = '0.1s';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));
}

// ===== 6. FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.classList.toggle('open');
  });
});

// ===== 7. RSVP MULTI-STEP =====
let currentStep = 1;
const totalSteps = 3;

document.querySelectorAll('.next-step').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
      currentStep++;
      document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    }
  });
});

document.querySelectorAll('.prev-step').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep > 1) {
      document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
      currentStep--;
      document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
    }
  });
});

// ===== 8. WISHING WALL (FORMSPREE) =====
const wishForm = document.getElementById('wish-form');
const wishesDisplay = document.getElementById('wishes-display');

if (wishForm) {
  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = wishForm.wish_name.value.trim();
    const message = wishForm.wish_message.value.trim();
    if (!name || !message) return;

    const submitBtn = wishForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const formData = new FormData(wishForm);

    fetch(wishForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if (response.ok) {
        alert('Thank you! Your beautiful wish has been sent to the couple. ♡');
        wishForm.reset();
        if(wishesDisplay) {
        const newWish = document.createElement('div');
        newWish.className = 'wish-card';
        newWish.innerHTML = `<strong>${name}</strong> - <p>${message}</p>`;
        newWish.style.left = Math.random() * 80 + 'vw'; // റാൻഡം പൊസിഷൻ
        newWish.style.animationDuration = (10 + Math.random() * 10) + 's'; // റാൻഡം സ്പീഡ്
        wishesDisplay.prepend(newWish);
      }
      } else {
        alert('Oops! Something went wrong. Please try again.');
      }
    })
    .catch(error => {
      alert('Network error. Please check your connection.');
    })
    .finally(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    });
  });
}

// ===== 9. VIRTUAL TOAST =====
const toastBtn = document.getElementById('toast-btn');
if (toastBtn) {
  toastBtn.addEventListener('click', () => {
    const toast = document.createElement('div');
    toast.textContent = '🥂 Cheers!';
    toast.style.cssText = `
      position: fixed; top: 20%; left: 50%; transform: translateX(-50%);
      font-size: 2rem; z-index: 10001; pointer-events: none;
      animation: toastFloat 1.5s ease-out forwards;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 1500);
  });
}

const style = document.createElement('style');
style.textContent = `
  @keyframes toastFloat {
    0% { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
    100% { opacity: 0; transform: translateX(-50%) translateY(-100px) scale(1.5); }
  }
`;
document.head.appendChild(style);

// ===== 10. DIRECTIONS =====
function getDirections() {
  const from = document.getElementById('from-location').value.trim(); 
  if (!from) {
    alert('Please enter your starting point');
    return;
  }
  const destination = '9.888344,76.316631'; 
  const origin = encodeURIComponent(from);
  window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`, '_blank');
}

// ===== 11. HERO SLIDESHOW =====
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

if (slides.length > 1) {
  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 5000);
}

// ===== 12. SCROLL PROGRESS =====
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });
}

// ===== 13. MUSIC TOGGLE & AUDIO REACTIVE =====
const musicToggle = document.getElementById('music-toggle');
const musicBars = document.querySelector('.music-bars');
if (musicToggle) {
  let musicPlaying = false;
  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      if(bgMusic) bgMusic.pause();
      musicToggle.textContent = '🔇';
      if(musicBars) musicBars.style.opacity = '0.3';
      document.body.classList.remove('music-playing'); // ഓഡിയോ റിയാക്ടീവ് ഓഫ് ചെയ്യാൻ
    } else {
      if(bgMusic) bgMusic.play().catch(() => {});
      musicToggle.textContent = '🔊';
      if(musicBars) musicBars.style.opacity = '1';
      document.body.classList.add('music-playing'); // ഓഡിയോ റിയാക്ടീവ് ഓൺ ചെയ്യാൻ
    }
    musicPlaying = !musicPlaying;
  });
}

// ===== 14. MAGNETIC BUTTONS =====
const magneticButtons = document.querySelectorAll('.btn, .hero-scroll, .filter-btn');
magneticButtons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = `translate(0px, 0px) scale(1)`;
  });
});

// ===== 15. BACK TO TOP =====
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 16. CLICK HEARTS & CURSOR =====
document.addEventListener('mousemove', (e) => {
  window.mouseX = e.clientX;
  window.mouseY = e.clientY;
});

document.addEventListener('click', function(e) {
  const heart = document.createElement('div');
  heart.innerHTML = '❤️';
  heart.style.position = 'fixed';
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '99999';
  heart.style.transform = 'translate(-50%, -50%)';
  heart.style.animation = 'floatHeart 1s ease-out forwards';
  
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});

const heartStyle = document.createElement('style');
heartStyle.innerHTML = `
  @keyframes floatHeart {
    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -100px) scale(1.5); }
  }
`;
document.head.appendChild(heartStyle);

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')) {
      themeToggle.textContent = '☀️';
    } else {
      themeToggle.textContent = '🌙';
    }
  });
}

// ===== SEND LOVE (FLOATING EMOJIS) =====
const sendLoveBtn = document.getElementById('send-love-btn');
if (sendLoveBtn) {
  sendLoveBtn.addEventListener('click', () => {
    const emojis = ['❤️', '🌸', '✨', '💖', '🌹'];
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.cssText = `
          position: fixed;
          bottom: 100px;
          left: ${Math.random() * 100}vw;
          font-size: ${Math.random() * 20 + 20}px;
          pointer-events: none;
          z-index: 99999;
          animation: floatUp 3s ease-out forwards;
        `;
        document.body.appendChild(emoji);
        setTimeout(() => emoji.remove(), 3000);
      }, i * 100); // ഓരോ എമോജിക്കും ഇടവേള
    }
  });
}

// എമോജികൾ മുകളിലേക്ക് പോകാനുള്ള ആനിമേഷൻ
const loveStyle = document.createElement('style');
loveStyle.innerHTML = `
  @keyframes floatUp {
    0% { opacity: 1; transform: translateY(0) rotate(0deg); }
    100% { opacity: 0; transform: translateY(-100vh) rotate(360deg); }
  }
`;
document.head.appendChild(loveStyle);

// ===== PWA SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}

// ===== TIMELINE PARALLAX =====
window.addEventListener('scroll', () => {
  const parallaxImages = document.querySelectorAll('.parallax-img');
  parallaxImages.forEach(img => {
    const speed = 0.1;
    const yPos = -(window.scrollY * speed);
    // ഇമേജ് ഏത് ഭാഗത്താണെന്ന് കണ്ടെത്തി മാത്രം ചലിപ്പിക്കാൻ
    const rect = img.parentElement.getBoundingClientRect();
    if(rect.top < window.innerHeight && rect.bottom > 0) {
      img.style.transform = `translateY(${yPos}px)`;
    }
  });
});