const IMAGES = {
  idle:  '/assets/character/storm-idle.webp',
  look:  '/assets/character/storm-look.webp',
  blink: '/assets/character/storm-blink.webp',
  focus: '/assets/character/storm-focus.webp',
};

let currentState = 'idle';
let blinkTimer = null;
let wrapper = null;

function swapCharacter(state) {
  if (!wrapper) return;

  const existing = wrapper.querySelector('.character-img');
  if (!existing) return;

  const next = new Image();
  next.src = IMAGES[state];
  next.alt = existing.alt;
  next.className = 'character-img fading';
  next.style.opacity = '0';
  next.style.transition = 'opacity 150ms ease';

  wrapper.appendChild(next);

  requestAnimationFrame(() => {
    next.style.opacity = '1';
    existing.style.transition = 'opacity 150ms ease';
    existing.style.opacity = '0';
  });

  setTimeout(() => {
    if (wrapper.contains(existing)) wrapper.removeChild(existing);
    next.classList.remove('fading');
    next.style.position = '';
    next.style.top = '';
    next.style.left = '';
  }, 160);
}

// Ambient loop: idle -> blink, and now and then a glance (look). Runs whether or not a
// panel is open, so deep-linked pages (/projects ...) stay alive too.
function scheduleBlink() {
  const delay = 3000 + Math.random() * 4000;
  blinkTimer = setTimeout(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (currentState === 'idle') {
      if (!reduced && Math.random() < 0.4) {
        setCharacterState('look');
        setTimeout(() => {
          // don't cancel a hover-driven look
          if (currentState === 'look' && !document.querySelector('.mission-card:hover, .mission-panel:hover')) setCharacterState('idle');
          scheduleBlink();
        }, 1400);
        return;
      }
      swapCharacter('blink');
      setTimeout(() => {
        if (currentState === 'idle') swapCharacter('idle');
        scheduleBlink();
      }, 150);
    } else {
      scheduleBlink();
    }
  }, delay);
}

export function setCharacterState(state) {
  if (state === currentState) return;
  if (state === 'blink') return; // blink is internal only
  currentState = state;
  swapCharacter(state);
}

export function initCharacter() {
  wrapper = document.querySelector('.character-image-wrapper');
  if (!wrapper) return;
  scheduleBlink();
}
