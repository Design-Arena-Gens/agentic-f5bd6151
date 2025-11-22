(() => {
  const root = document.documentElement;
  const card = document.querySelector('.card');
  const front = document.querySelector('.card-front');
  const back = document.getElementById('message');
  const openBtn = document.getElementById('open-button');
  const flipBtn = document.getElementById('flip-button');
  const confettiBtn = document.getElementById('confetti-button');
  const toggle = document.getElementById('card-toggle');
  const confettiCanvas = document.getElementById('confetti-canvas');

  // Accessible flip toggle
  function openCard() {
    if (!card.classList.contains('is-open')) {
      card.classList.add('is-open');
      toggle?.setAttribute('aria-pressed', 'true');
      back.hidden = false;
      // Small entrance confetti
      burstConfetti('entrance');
    }
  }
  function closeCard() {
    if (card.classList.contains('is-open')) {
      card.classList.remove('is-open');
      toggle?.setAttribute('aria-pressed', 'false');
      // Delay hiding back content to allow animation
      setTimeout(() => { back.hidden = true; }, 450);
    }
  }

  openBtn?.addEventListener('click', openCard);
  flipBtn?.addEventListener('click', closeCard);
  toggle?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (card.classList.contains('is-open')) closeCard(); else openCard();
    }
  });
  toggle?.addEventListener('click', () => {
    if (card.classList.contains('is-open')) closeCard(); else openCard();
  });

  // Parallax tilt
  front.addEventListener('mousemove', (e) => {
    const rect = front.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * -8;
    const rotateX = (y - 0.5) * 8;
    front.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  front.addEventListener('mouseleave', () => {
    front.style.transform = '';
  });

  // Confetti helpers
  let confettiApi = null;
  function getConfetti() {
    if (confettiApi) return confettiApi;
    if (window.confetti) {
      // Create instance pinned to our canvas
      confettiApi = window.confetti.create(confettiCanvas, { resize: true, useWorker: true });
    } else {
      // Lightweight fallback confetti-like effect
      confettiApi = (opts) => {
        // Basic fallback: create colorful dots that fall
        for (let i = 0; i < (opts.particleCount || 80); i++) {
          const dot = document.createElement('div');
          dot.style.position = 'fixed';
          dot.style.left = Math.random() * 100 + 'vw';
          dot.style.top = '-10px';
          dot.style.width = dot.style.height = (Math.random() * 6 + 4) + 'px';
          dot.style.borderRadius = '50%';
          dot.style.background = `hsl(${Math.floor(Math.random()*360)}, 85%, 65%)`;
          dot.style.zIndex = 6;
          dot.style.pointerEvents = 'none';
          document.body.appendChild(dot);
          const duration = Math.random() * 1500 + 1500;
          const endX = (Math.random() * 40 - 20);
          dot.animate([
            { transform: `translate(0, 0)`, opacity: 1 },
            { transform: `translate(${endX}vw, 100vh)`, opacity: 0.9 }
          ], { duration, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.then(() => dot.remove()).catch(() => dot.remove());
        }
      };
    }
    return confettiApi;
  }

  function burstConfetti(kind = 'celebrate') {
    const conf = getConfetti();
    if (!conf) return;
    if (kind === 'entrance') {
      conf({ particleCount: 120, spread: 70, startVelocity: 40, scalar: 0.9, origin: { y: 0.25 } });
      setTimeout(() => conf({ particleCount: 80, spread: 100, startVelocity: 35, scalar: 0.8, origin: { y: 0.1 } }), 200);
    } else {
      // Big celebration
      const defaults = { spread: 360, ticks: 90, gravity: 0.9, decay: 0.92, scalar: 1.1 };
      conf({ ...defaults, particleCount: 180, origin: { x: 0.15, y: 0.2 } });
      conf({ ...defaults, particleCount: 180, origin: { x: 0.85, y: 0.2 } });
      setTimeout(() => conf({ ...defaults, particleCount: 160, origin: { x: 0.5, y: 0.2 } }), 150);
    }
  }

  confettiBtn?.addEventListener('click', () => {
    burstConfetti('celebrate');
    confettiBtn.classList.add('pulse');
    setTimeout(() => confettiBtn.classList.remove('pulse'), 600);
  });

  // Add subtle pulse keyframes to secondary button
  const style = document.createElement('style');
  style.textContent = `
    .btn.secondary.pulse { transform: scale(1.03); box-shadow: 0 12px 30px rgba(34,211,238,.35); }
  `;
  document.head.appendChild(style);
})();

