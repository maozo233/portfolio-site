// The two strokes follow the split D on the printed portfolio cover.
const svg = document.querySelector('.form-texture svg');
const stem = svg.querySelector('.stem');
const bowl = svg.querySelector('.bowl');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, previous = 0;

const header = document.querySelector('.site-header');
const dialog = document.querySelector('#project-dialog');
const layer = svg.parentElement;
let scroll = 0, targetScroll = 0;
let followX = 0, followY = 0;
let lastRender = 0;
let lastBlurStr = '';
let lastOpacityStr = '';
let lastWordOpacityStr = '';

// Deterministic irrational-ratio seeds so every word group and every glyph
// drifts and warps out of phase like refraction underwater.
function hashSeed(index, salt) {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function wave(t, f1, p1, f2, p2, mix = .48) {
  return (Math.sin(t * f1 + p1) + mix * Math.sin(t * f2 + p2)) / (1 + mix);
}

const sectionWords = document.querySelectorAll('.section-texture > span');
const wordStates = [...sectionWords].map((word, wordIndex) => {
  const letters = [...word.textContent];
  const glyphs = letters.map((letter, letterIndex) => {
    const glyph = document.createElement('i');
    glyph.textContent = letter;
    glyph.style.setProperty('--letter-position', letters.length > 1 ? 2 * letterIndex / (letters.length - 1) - 1 : 0);
    const id = wordIndex * 31 + letterIndex + 1;
    return {
      el: glyph,
      fx1: .34 + hashSeed(id, 1) * .28,
      fx2: .71 + hashSeed(id, 2) * .42,
      px1: hashSeed(id, 3) * Math.PI * 2,
      px2: hashSeed(id, 4) * Math.PI * 2,
      fy1: .29 + hashSeed(id, 5) * .26,
      fy2: .63 + hashSeed(id, 6) * .39,
      py1: hashSeed(id, 7) * Math.PI * 2,
      py2: hashSeed(id, 8) * Math.PI * 2,
      fw1: .24 + hashSeed(id, 9) * .24,
      fw2: .57 + hashSeed(id, 10) * .36,
      pw1: hashSeed(id, 11) * Math.PI * 2,
      pw2: hashSeed(id, 12) * Math.PI * 2,
      amp: .78 + hashSeed(id, 13) * .48,
    };
  });
  word.replaceChildren(...glyphs.map(g => g.el));
  return {
    el: word,
    container: word.parentElement,
    visible: true,
    glyphs,
    fx: .19 + hashSeed(wordIndex, 21) * .14,
    fy: .16 + hashSeed(wordIndex, 22) * .13,
    ft: .22 + hashSeed(wordIndex, 23) * .15,
    px: hashSeed(wordIndex, 24) * Math.PI * 2,
    py: hashSeed(wordIndex, 25) * Math.PI * 2,
    pt: hashSeed(wordIndex, 26) * Math.PI * 2,
  };
});

if ('IntersectionObserver' in window) {
  const wordObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const ws = wordStates.find(item => item.container === entry.target);
      if (ws) ws.visible = entry.isIntersecting;
    }
  }, { rootMargin: '240px 0px' });
  for (const ws of wordStates) wordObserver.observe(ws.container);
}

function renderSectionWords(t, ambient) {
  // Drift lags behind the bend, using the same two easing speeds as the logo.
  const baseDepth = 34 * scroll + 14 * followX - 8 * followY;
  for (const ws of wordStates) {
    if (!ws.visible && ambient) continue;

    const wx = ambient ? wave(t, ws.fx, ws.px, ws.fx * 1.73, ws.py) : 0;
    const wy = ambient ? wave(t, ws.fy, ws.py, ws.fy * 1.61, ws.pt) : 0;
    const wt = ambient ? wave(t, ws.ft, ws.pt, ws.ft * 1.87, ws.px) : 0;
    const style = ws.el.style;
    style.setProperty('--word-x', (followX * .12 + wx * .032).toFixed(4) + 'em');
    style.setProperty('--word-y', (-followY * .075 + wy * .026).toFixed(4) + 'em');
    style.setProperty('--word-z', (baseDepth + wt * 14).toFixed(2) + 'px');
    style.setProperty('--word-pitch', (-y * 6 + wy * 2.2).toFixed(3) + 'deg');
    style.setProperty('--word-yaw', (x * 8 + wx * 2.8).toFixed(3) + 'deg');
    style.setProperty('--bend', (x * 4 + wt * 1.4).toFixed(3) + 'deg');
    style.setProperty('--lift', (y * .04 + wy * .014).toFixed(4) + 'em');

    for (const g of ws.glyphs) {
      const gs = g.el.style;
      if (!ambient) {
        gs.setProperty('--glyph-x', '0em');
        gs.setProperty('--glyph-y', '0em');
        gs.setProperty('--glyph-rot', '0deg');
        gs.setProperty('--glyph-skew-x', '0deg');
        gs.setProperty('--glyph-skew-y', '0deg');
        gs.setProperty('--glyph-scale-x', '1');
        gs.setProperty('--glyph-scale-y', '1');
        continue;
      }
      const dx = wave(t, g.fx1, g.px1, g.fx2, g.px2) * g.amp;
      const dy = wave(t, g.fy1, g.py1, g.fy2, g.py2) * g.amp;
      const dw = wave(t, g.fw1, g.pw1, g.fw2, g.pw2) * g.amp;
      const stretch = dw * .026;
      gs.setProperty('--glyph-x', (dx * .028).toFixed(4) + 'em');
      gs.setProperty('--glyph-y', (dy * .042).toFixed(4) + 'em');
      gs.setProperty('--glyph-rot', (dw * 2.1).toFixed(3) + 'deg');
      gs.setProperty('--glyph-skew-x', (dx * 2.4).toFixed(3) + 'deg');
      gs.setProperty('--glyph-skew-y', (dy * 2.6).toFixed(3) + 'deg');
      // Area-preserving inverse stretch mimics liquid refraction.
      gs.setProperty('--glyph-scale-x', (1 + stretch).toFixed(4));
      gs.setProperty('--glyph-scale-y', (1 - stretch * .88).toFixed(4));
    }
  }
}

function render(now = performance.now()) {
  const ambient = !motion.matches;
  const t = now * .001;
  const dialogOpen = Boolean(dialog?.open);
  const home = layer.parentElement === document.body;
  const pointerStrength = Math.min(1, Math.hypot(x, y));
  // Quantize blur to 0.5px steps driven only by pointer movement to avoid
  // 60fps full-viewport filter re-rasterization while idle.
  const rawBlur = (4 + 13 * pointerStrength) * Math.min(1, innerWidth / 800);
  const blurStr = (Math.round(rawBlur * 2) / 2).toFixed(1) + 'px';
  const blurChanged = blurStr !== lastBlurStr;
  if (blurChanged) lastBlurStr = blurStr;

  if (!home && dialogOpen) {
    const bounds = layer.getBoundingClientRect();
    const travelX = Math.max(0, Math.min(160, innerWidth * .105, (bounds.width - svg.clientWidth) / 2));
    const targetCenter = (bounds.top + bounds.bottom) / 2 - followY * Math.min(92, bounds.height * .115);
    const halfHeight = svg.clientHeight / 2;
    const minCenter = bounds.top + halfHeight;
    const maxCenter = bounds.bottom - halfHeight;
    const center = Math.max(minCenter, Math.min(maxCenter, targetCenter));
    const svgDriftX = ambient ? wave(t, .23, 0.7, .51, 2.4) * 12 : 0;
    const svgDriftY = ambient ? wave(t, .19, 1.9, .43, 4.1) * 10 : 0;
    svg.style.setProperty('--drift-x', (followX * travelX + svgDriftX).toFixed(2) + 'px');
    svg.style.setProperty('--drift-y', (center - bounds.top - bounds.height / 2 + svgDriftY).toFixed(2) + 'px');
    // Project each stroke about its own center with independent underwater drift.
    const stemWaveX = ambient ? wave(t, .37, 0.4, .81, 2.1) : 0;
    const stemWaveY = ambient ? wave(t, .31, 1.7, .67, 3.8) : 0;
    const bowlWaveX = ambient ? wave(t, .29, 2.9, .73, 0.9) : 0;
    const bowlWaveY = ambient ? wave(t, .35, 4.3, .61, 1.5) : 0;
    const perspective = 900;
    const pointerDepth = 14 * followX - 8 * followY;
    const stemDepth = -30 * scroll - pointerDepth + stemWaveY * 14;
    const bowlDepth = 27 * scroll + pointerDepth + bowlWaveX * 16;
    const stemScale = perspective / (perspective - stemDepth);
    const bowlScale = perspective / (perspective - bowlDepth);
    const stemX = -36 - 48 * scroll - 9 * x + stemWaveX * 12;
    const bowlX = 36 + 52 * scroll + 9 * x + bowlWaveX * 14;
    const stemY = 10 - 134 * scroll + stemWaveY * 14;
    const bowlY = -8 + 118 * scroll + bowlWaveY * 12;
    stem.setAttribute('transform', `translate(${stemX.toFixed(2)} ${stemY.toFixed(2)}) translate(60 370) scale(${stemScale.toFixed(4)}) translate(-60 -370)`);
    bowl.setAttribute('transform', `translate(${bowlX.toFixed(2)} ${bowlY.toFixed(2)}) translate(370 310) scale(${bowlScale.toFixed(4)}) translate(-370 -310)`);
    const sx = x + stemWaveX * .34;
    const sy = y + stemWaveY * .34;
    const bx = x + bowlWaveX * .36;
    const by = y + bowlWaveY * .36;
    const arcX = 552 + 64 * bx;
    const middle = 311 + 46 * by;
    const top = 45 - 23 * by;
    const bottom = 572 + 30 * by;
    stem.setAttribute('d', `M ${(60 - 20 * sx).toFixed(2)} ${(100 + 17 * sy).toFixed(2)} Q ${(60 + 24 * sx).toFixed(2)} ${(362 + stemWaveY * 18).toFixed(2)} ${(60 - 9 * sx).toFixed(2)} ${(640 - 15 * sy).toFixed(2)}`);
    bowl.setAttribute('d', `M ${(188 + 10 * bx).toFixed(2)} ${top.toFixed(2)} L 240 ${top.toFixed(2)}
    C ${(415 + 28 * bx).toFixed(2)} ${top.toFixed(2)} ${arcX.toFixed(2)} ${(middle - 142).toFixed(2)} ${arcX.toFixed(2)} ${middle.toFixed(2)}
    C ${arcX.toFixed(2)} ${(middle + 142).toFixed(2)} ${(415 - 20 * bx).toFixed(2)} ${bottom.toFixed(2)} 240 ${bottom.toFixed(2)} L ${(188 - 9 * bx).toFixed(2)} ${bottom.toFixed(2)}`);
    const opStr = (.07 + (.024 - .07) * pointerStrength).toFixed(3);
    if (opStr !== lastOpacityStr) {
      lastOpacityStr = opStr;
      layer.style.setProperty('--texture-opacity', opStr);
    }
    if (blurChanged) layer.style.setProperty('--texture-blur', blurStr);
    return;
  }

  // Skip homepage background words while the modal dialog covers the viewport.
  if (dialogOpen) return;

  const wordOpStr = (.07 + (.035 - .07) * pointerStrength).toFixed(3);
  const wordOpChanged = wordOpStr !== lastWordOpacityStr;
  if (wordOpChanged) lastWordOpacityStr = wordOpStr;
  if (wordOpChanged || blurChanged) {
    for (const surface of sectionWords) {
      if (wordOpChanged) surface.style.setProperty('--texture-opacity', wordOpStr);
      if (blurChanged) surface.style.setProperty('--texture-blur', blurStr);
    }
  }
  renderSectionWords(t, ambient);
}

function tick(time) {
  if (motion.matches || document.hidden) {
    frame = 0;
    return;
  }
  const dt = Math.min(64, Math.max(0, time - previous));
  const ease = 1 - Math.exp(-dt / 150);
  const followEase = 1 - Math.exp(-dt / 290);
  followX += (targetX - followX) * followEase;
  followY += (targetY - followY) * followEase;
  previous = time;
  x += (targetX - x) * ease;
  y += (targetY - y) * ease;
  scroll += (targetScroll - scroll) * ease;

  const active = Math.hypot(targetX - x, targetY - y) > 0.002
    || Math.hypot(targetX - followX, targetY - followY) > 0.002
    || Math.abs(targetScroll - scroll) > 0.0005;
  // Run full 60fps during pointer/scroll interaction; cap idle ambient drift to ~30fps.
  if (active || time - lastRender >= 32) {
    lastRender = time;
    render(time);
  }
  frame = requestAnimationFrame(tick);
}

function track(event) {
  if (motion.matches) return;
  targetX = Math.max(-1, Math.min(1, 2 * event.clientX / innerWidth - 1));
  targetY = Math.max(-1, Math.min(1, 1 - 2 * event.clientY / innerHeight));
  schedule();
}
window.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') track(e); }, { passive: true });
window.addEventListener('pointerdown', e => { if (e.isPrimary) track(e); }, { capture: true, passive: true });
function recenter() {
  targetX = targetY = 0;
  schedule();
}
document.documentElement.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') recenter(); });
window.addEventListener('blur', recenter);
function schedule() {
  if (!frame && !motion.matches && !document.hidden) {
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
}
function updateScroll() {
  const page = document.scrollingElement;
  const scrollRange = Math.max(1, page.scrollHeight - page.clientHeight);
  targetScroll = Math.min(1, Math.max(0, page.scrollTop / scrollRange));
  if (motion.matches) render();
  schedule();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(frame);
    frame = 0;
  } else {
    schedule();
  }
});
if (dialog) {
  new MutationObserver(() => {
    lastBlurStr = '';
    lastOpacityStr = '';
    lastWordOpacityStr = '';
    render();
  }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
}
new ResizeObserver(() => render()).observe(layer);
new ResizeObserver(updateScroll).observe(header);
new ResizeObserver(updateScroll).observe(document.body);
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();
motion.addEventListener('change', () => {
  cancelAnimationFrame(frame);
  frame = followX = followY = x = y = targetX = targetY = scroll = 0;
  updateScroll();
  render();
});
render();
schedule();
