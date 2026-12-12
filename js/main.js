(function () {
  'use strict';

  // ---- Filigree artwork -------------------------------------------------
  // l(d) = a stroked line, s(d) = a shape that draws, then fills with silver
  const l = (d, w) => `<path d="${d}" pathLength="1"${w ? ` style="stroke-width:${w}"` : ''}/>`;
  const s = (d) => `<path class="solid" d="${d}" pathLength="1"/>`;
  const dot = (x, y, r) => `<circle class="solid" cx="${x}" cy="${y}" r="${r}" pathLength="1"/>`;

  const diag = (d) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, '$2 $1');

  const cornerParts = (() => {
    const top = [
      'M40 40 C70 30 100 34 120 46 C140 58 160 54 166 40 C171 28 160 20 150 26 C142 31 146 42 154 40',
      'M120 46 C140 72 176 72 198 52 C206 44 202 34 193 36 C186 38 188 47 194 46',
      'M72 72 C90 78 100 92 96 104 C92 112 82 108 84 100',
      'M150 26 C170 14 196 14 214 22',
      'M196 52 C206 60 220 62 232 58'
    ];
    const parts = [];
    // Frame lines (rounded L) with diamond tips, echoing the card
    parts.push(l('M8 236 L8 72 C8 34 34 8 72 8 L236 8', 1.6));
    parts.push(l('M22 206 L22 80 C22 46 46 22 80 22 L206 22', 0.8));
    parts.push(s('M236 8 L246 3 L256 8 L246 13 Z'));
    parts.push(s('M8 236 L3 246 L8 256 L13 246 Z'));
    // Leaf pointing into the corner
    parts.push(s('M34 34 C50 38 66 50 72 72 C50 66 38 50 34 34 Z'));
    // Mirrored scrolls along both edges
    top.forEach((d) => { parts.push(l(d)); parts.push(l(diag(d))); });
    parts.push(dot(178, 36, 2.2), dot(36, 178, 2.2), dot(58, 58, 2.6), dot(110, 112, 1.8));
    return parts.join('');
  })();

  const corner = `<svg viewBox="0 0 260 260" preserveAspectRatio="xMinYMin meet">${cornerParts}</svg>`;

  const dividerHalf = [
    l('M284 40 C250 40 232 30 202 30 C172 30 150 44 120 44 C92 44 70 34 42 38 C26 40 20 50 28 56 C36 62 46 52 38 46', 1.5),
    l('M272 33 C256 20 236 15 222 22 C210 28 214 42 224 40 C232 38 230 30 224 30'),
    l('M264 48 C248 60 226 62 212 54 C204 50 206 42 213 44'),
    l('M300 20 C296 10 287 8 283 13 C280 17 284 21 288 19'),
    s('M162 38 C152 26 138 22 126 26 C136 32 148 36 162 38 Z'),
    s('M104 47 C96 56 84 60 74 56 C82 50 92 47 104 47 Z'),
    dot(186, 46, 2), dot(98, 34, 2.2), dot(60, 46, 1.6)
  ].join('');

  const divider = `<svg viewBox="0 0 600 80">
      <g>${dividerHalf}</g>
      <g transform="translate(600 0) scale(-1 1)">${dividerHalf}</g>
      ${s('M300 22 C306 31 316 36 316 45 C316 53 306 57 300 51 C294 57 284 53 284 45 C284 36 294 31 300 22 Z')}
      ${l('M300 30 C304 36 308 40 308 45 C308 49 303 50 300 47 C297 50 292 49 292 45 C292 40 296 36 300 30 Z', 0.8)}
      ${s('M300 58 L304 65 L300 73 L296 65 Z')}
    </svg>`;

  // Small corner for cards
  const mini = `<svg viewBox="0 0 80 80">
      ${l('M3 70 L3 20 C3 10 10 3 20 3 L70 3', 1.3)}
      ${s('M12 12 C20 14 26 20 28 28 C20 26 14 20 12 12 Z')}
      ${l('M28 28 C40 26 48 18 46 11 C44 6 38 8 39 13')}
      ${l('M28 28 C26 40 18 48 11 46 C6 44 8 38 13 39')}
      ${dot(56, 10, 1.6)}${dot(10, 56, 1.6)}
    </svg>`;

  const ART = { corner, divider, mini };

  document.querySelectorAll('[data-filigree]').forEach((el) => {
    el.innerHTML = ART[el.dataset.filigree] || '';
    el.querySelectorAll('path, circle').forEach((p, i) => p.style.setProperty('--i', i));
  });

  const targets = document.querySelectorAll('.fil, .reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-drawn');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -5% 0px' });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add('is-drawn'));
  }

  const sparkles = document.querySelector('.sparkles');
  if (sparkles) {
    for (let i = 0; i < 28; i++) {
      const d = document.createElement('i');
      d.style.left = Math.random() * 100 + '%';
      d.style.top = Math.random() * 100 + '%';
      d.style.animationDelay = (Math.random() * 8).toFixed(2) + 's';
      d.style.animationDuration = (5 + Math.random() * 6).toFixed(2) + 's';
      d.style.setProperty('--size', (1 + Math.random() * 2.2).toFixed(1) + 'px');
      sparkles.appendChild(d);
    }
  }

  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
