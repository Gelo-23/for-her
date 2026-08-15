// Floating petals
const petalContainer = document.getElementById('petals');
const petalCount = 18;
for (let i = 0; i < petalCount; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.innerHTML = '❀';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (10 + Math.random() * 14) + 'px';
  p.style.color = Math.random() > 0.5 ? '#d99a94' : '#c8a86a';
  p.style.animationDuration = (8 + Math.random() * 10) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  petalContainer.appendChild(p);
}

// Reveal message + photo after clicking "Yes"
function revealYes() {
  const box = document.getElementById('revealBox');
  box.classList.add('show');
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Show the photo only if it actually loads (so a missing placeholder doesn't break the layout)
const revealPhoto = document.getElementById('revealPhoto');
if (revealPhoto) {
  revealPhoto.addEventListener('load', () => {
    revealPhoto.style.display = 'block';
  });
  revealPhoto.addEventListener('error', () => {
    revealPhoto.style.display = 'none';
  });
}

// Playful dodge for the "no" button
function moveButton() {
  const btn = document.getElementById('noBtn');
  const container = btn.parentElement.getBoundingClientRect();
  const maxX = Math.max(container.width - btn.offsetWidth - 20, 40);
  const maxY = 60;
  const x = (Math.random() - 0.5) * maxX;
  const y = (Math.random() - 0.5) * maxY;
  btn.style.position = 'relative';
  btn.style.transform = `translate(${x}px, ${y}px)`;
}