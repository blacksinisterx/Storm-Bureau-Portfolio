import { gsap } from 'gsap';

export function initResume() {
  const trigger = document.getElementById('resume-trigger');
  const modal   = document.getElementById('resume-modal');
  const overlay = document.getElementById('resume-overlay');
  const closeBtn = document.getElementById('resume-modal-close');
  if (!trigger || !modal || !overlay || !closeBtn) return;

  function open() {
    modal.style.display = 'flex';
    overlay.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(modal,
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' }
    );
    closeBtn.focus();
  }

  function close() {
    gsap.to(modal, {
      opacity: 0, scale: 0.96, duration: 0.2, ease: 'power2.in',
      onComplete() { modal.style.display = 'none'; },
    });
    gsap.to(overlay, {
      opacity: 0, duration: 0.2,
      onComplete() { overlay.style.display = 'none'; },
    });
    modal.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    trigger.focus();
  }

  trigger.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') close();
  });
}
