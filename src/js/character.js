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

  // A swap can start while the previous one is still fading (hover then focus within 160ms):
  // drop any stale images so only the current one is faded out, and nothing piles up.
  const all = wrapper.querySelectorAll('.character-img');
  all.forEach((img, i) => { if (i < all.length - 1) img.remove(); });
  const existing = all[all.length - 1];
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

// Two resting poses: 'idle' (board) and 'focus' (a panel is open). 'look' is a glance
// that always falls back to the resting pose. 'base' means "return to the resting pose".
let baseState = 'idle';

const hovering = () => document.querySelector('.mission-card:hover, .mission-panel:hover');

// Ambient loop: blink while idle, a glance now and then in either pose. Keeps running
// with a panel open, so deep-linked pages stay alive too.
function scheduleBlink() {
  const delay = 3000 + Math.random() * 4000;
  blinkTimer = setTimeout(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (currentState === baseState) {
      const glance = baseState === 'focus' || Math.random() < 0.4; // no blink art for the focus pose
      if (glance && !reduced) {
        setCharacterState('look');
        setTimeout(() => {
          if (currentState === 'look' && !hovering()) setCharacterState('base'); // keep a hover-driven look
          scheduleBlink();
        }, 1400);
        return;
      }
      if (baseState === 'idle') {
        swapCharacter('blink');
        setTimeout(() => {
          if (currentState === 'idle') swapCharacter('idle');
          scheduleBlink();
        }, 150);
        return;
      }
    }
    scheduleBlink();
  }, delay);
}

export function setCharacterState(state) {
  if (state === 'blink') return; // blink is internal only
  if (state === 'idle' || state === 'focus') baseState = state;
  if (state === 'base') state = baseState;
  if (state === currentState) return;
  currentState = state;
  swapCharacter(state);
}

export function initCharacter() {
  wrapper = document.querySelector('.character-image-wrapper');
  if (!wrapper) return;
  scheduleBlink();
}
