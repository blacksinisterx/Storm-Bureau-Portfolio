let glitchTimer = null;

export function initAnimations() {
  // Glitch effect fires randomly on sidebar name element
  const nameEl = document.querySelector('.sidebar-name');
  if (!nameEl) return;

  // Ensure data-text attribute is set for ::before/::after pseudo content
  nameEl.setAttribute('data-text', nameEl.textContent);

  function triggerGlitch() {
    nameEl.classList.add('glitch');
    setTimeout(() => nameEl.classList.remove('glitch'), 80);
  }

  function scheduleGlitch() {
    const delay = 8000 + Math.random() * 6000;
    glitchTimer = setTimeout(() => {
      // Only glitch if not in professional mode and not reduced-motion
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isProfessional = document.body.classList.contains('professional-mode');
      if (!prefersReduced && !isProfessional) {
        triggerGlitch();
      }
      scheduleGlitch();
    }, delay);
  }

  scheduleGlitch();
}
