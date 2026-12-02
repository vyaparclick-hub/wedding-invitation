let currentImages = [];
let currentIndex = 0;

function openLightbox(img) {
  currentImages = Array.from(document.querySelectorAll('.gallery-grid img:not(.hide)'));
  currentIndex = currentImages.indexOf(img);
  showLightboxImage();
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function showLightboxImage() {
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = currentImages[currentIndex].src;
}

function navigateLightbox(dir) {
  currentIndex = (currentIndex + dir + currentImages.length) % currentImages.length;
  showLightboxImage();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') navigateLightbox(1);
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    document.querySelectorAll('.gallery-item').forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ലൈറ്റ്ബോക്സിൽ ഫിൽട്ടർ ചെയ്ത ഇമേജുകൾ മാത്രം വരാൻ
function openLightbox(img) {
  // ഫിൽട്ടർ ചെയ്ത ഇമേജുകൾ മാത്രം എടുക്കുക
  currentImages = Array.from(document.querySelectorAll('.gallery-item')).filter(item => {
    return item.style.display !== 'none';
  }).map(item => item.querySelector('img'));

  currentIndex = currentImages.indexOf(img);
  showLightboxImage();
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ===== GALLERY IMAGE REVEAL =====
const galleryImages = document.querySelectorAll('.gallery-grid img');

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // ഓരോ ഇമേജിനും ഒരു ചെറിയ ഡിലേ നൽകാൻ
      setTimeout(() => {
        entry.target.classList.add('reveal-img');
      }, 100); 
      imageObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

galleryImages.forEach(img => imageObserver.observe(img));

// ===== YOUTUBE FACADE =====
document.querySelectorAll('.youtube-facade').forEach(facade => {
  facade.addEventListener('click', function() {
    const videoId = this.getAttribute('data-video-id');
    const iframe = document.createElement('iframe');
    iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1`);
    iframe.setAttribute('allow', 'autoplay; encrypted-media');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.position = 'absolute';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.border = 'none';
    
    this.innerHTML = '';
    this.appendChild(iframe);
  });
});

// ===== COVERFLOW HORIZONTAL SCROLL =====
const coverflowGrid = document.querySelector('.coverflow-grid');
if (coverflowGrid) {
  coverflowGrid.addEventListener('wheel', (evt) => {
    if (evt.deltaY !== 0) {
      evt.preventDefault();
      coverflowGrid.scrollLeft += evt.deltaY;
    }
  });
}

