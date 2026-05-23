let animFrame = null;
let canvas = null;
let ctx = null;
let nodes = [];
let particles = [];
let isPaused = false;

function initParticles() {
  canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  ctx = canvas.getContext('2d');
  resize();

  const style = getComputedStyle(document.documentElement);
  const colorViolet = style.getPropertyValue('--color-violet').trim() || '#a78bfa';
  const colorVioletDeep = style.getPropertyValue('--color-violet-deep').trim() || '#3d2d7a';

  // Initialize nodes
  nodes = [];
  for (let i = 0; i < 40; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: 2,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.3 + Math.random() * 0.2,
    });
  }

  // Initialize floating particles
  particles = [];
  for (let i = 0; i < 20; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vy: -(0.3 + Math.random() * 0.3),
      size: Math.random() < 0.5 ? 1.5 : 2,
      opacity: 0.12,
      shape: Math.random() < 0.5 ? 'square' : 'diamond',
    });
  }

  function loop(timestamp) {
    if (isPaused) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const t = timestamp / 1000;

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (const node of nodes) {
      const pulse = Math.sin(t + node.phase);
      const r = node.radius + pulse * 0.4;
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(167, 139, 250, ${node.opacity})`;
      ctx.fill();

      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > canvas.width)  node.vx *= -1;
      if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
    }

    // Draw floating particles
    for (const p of particles) {
      p.x += Math.sin(t + p.y * 0.01) * 0.2;
      p.y += p.vy;
      if (p.y < 0) {
        p.y = canvas.height;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = `rgba(61, 45, 122, ${p.opacity})`;

      if (p.shape === 'diamond') {
        ctx.rotate(Math.PI / 4);
      }
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }

    animFrame = requestAnimationFrame(loop);
  }

  animFrame = requestAnimationFrame(loop);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      isPaused = true;
      cancelAnimationFrame(animFrame);
    } else {
      isPaused = false;
      animFrame = requestAnimationFrame(loop);
    }
  });

  window.addEventListener('resize', resize);
}

function resize() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

export function drawSpeedLines(originX, originY) {
  const sc = document.createElement('canvas');
  sc.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 50;
  `;
  sc.width = window.innerWidth;
  sc.height = window.innerHeight;
  document.body.appendChild(sc);
  const sctx = sc.getContext('2d');

  const LINES = 24;
  const DURATION = 300;
  const startTime = performance.now();

  const angles = Array.from({ length: LINES }, (_, i) => (i / LINES) * Math.PI * 2);
  const lengths = Array.from({ length: LINES }, () => 100 + Math.random() * 200);
  const widths  = Array.from({ length: LINES }, () => 1 + Math.random());

  function animate(now) {
    const progress = Math.min((now - startTime) / DURATION, 1);
    sctx.clearRect(0, 0, sc.width, sc.height);

    for (let i = 0; i < LINES; i++) {
      const len = lengths[i] * progress;
      const alpha = progress < 0.7 ? progress * 0.6 : (1 - progress) * 0.6;
      sctx.beginPath();
      sctx.moveTo(originX, originY);
      sctx.lineTo(
        originX + Math.cos(angles[i]) * len,
        originY + Math.sin(angles[i]) * len
      );
      sctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
      sctx.lineWidth = widths[i];
      sctx.stroke();
    }

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      sc.remove();
    }
  }
  requestAnimationFrame(animate);
}

export { initParticles };
