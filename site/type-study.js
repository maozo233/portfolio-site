export function mountTypeStudy(figure) {
  if (!figure) return;
  const words = [...figure.querySelectorAll('.form-letters')];
  const composition = figure.querySelector('.study-words');
  const telemetry = figure.querySelector('[data-study-telemetry]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lastTelemetry = '';
  function formatAxis(value) {
    const n = Math.round(Math.max(-1, Math.min(1, value)) * 99);
    return (n < 0 ? '-' : '+') + String(Math.abs(n)).padStart(2, '0');
  }
  // The cuts climb together across each word, like a single displaced line of type.
  const bands = [
    {level:.42, thickness:.02, travel:-.055},
    {level:.51, thickness:.13, travel:.15},
    {level:.73, thickness:.035, travel:-.08}
  ];

  // Deterministic irrational-ratio seeds so every glyph and refraction slice
  // drifts and warps out of phase even when the pointer is idle.
  function hashSeed(index, salt) {
    const value = Math.sin((index + 1) * 17.137 + salt * 63.719) * 43758.5453;
    return value - Math.floor(value);
  }
  function wave(t, f1, p1, f2, p2, mix = .46) {
    return (Math.sin(t * f1 + p1) + mix * Math.sin(t * f2 + p2)) / (1 + mix);
  }

  // Both words share the same center for the composition's pointer and scroll depth.
  function measureWords() {
    const boxes = words.map(svg => svg.getBoundingClientRect());
    const centerX = (Math.min(...boxes.map(b => b.left)) + Math.max(...boxes.map(b => b.right))) / 2;
    const centerY = (Math.min(...boxes.map(b => b.top)) + Math.max(...boxes.map(b => b.bottom))) / 2;
    const bounds = composition.getBoundingClientRect();
    composition.style.transformOrigin = ((centerX - bounds.left) / bounds.width * 100) + '% '
      + ((centerY - bounds.top) / bounds.height * 100) + '%';
    // Measure across both words so Echo continues the falloff from Axis's I.
    const scales = boxes.map((box, i) => box.width / words[i].viewBox.baseVal.width);
    const centers = letters.map(({box, wordIndex}) =>
      boxes[wordIndex].left + (box.x + box.width / 2) * scales[wordIndex]);
    const pivotX = centers[2];
    const axis = letters[2].box;
    const pivotY = boxes[0].top + (axis.y + axis.height / 2) * scales[0];
    const leftReach = pivotX - Math.min(...centers);
    const rightReach = Math.max(...centers) - pivotX;
    letters.forEach((letter, i) => {
      const w = letter.wordIndex;
      const distance = centers[i] - pivotX;
      const reach = distance < 0 ? leftReach : rightReach;
      letter.amplitude = .24 + 1.35 * Math.sqrt(Math.abs(distance) / reach);
      letter.side = distance < 0 ? -1 : 1;
      letter.pivotX = (pivotX - boxes[w].left) / scales[w];
      letter.pivotY = (pivotY - boxes[w].top) / scales[w];
    });
  }
  function add(parent, tag, attrs = {}) {
    const node = document.createElementNS(parent.namespaceURI, tag);
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    parent.append(node);
    return node;
  }
  const letters = words.flatMap((svg, wordIndex) => {
    const defs = add(svg,'defs');
    const pad = svg.classList.contains('study-echo') ? 12 : 2;
    const paths = [...svg.querySelectorAll(':scope > path')];
    const axis = paths[2].getBBox();
    const cutCenter = axis.x + axis.width / 2;
    return paths.map((path,i) => {
      const box = path.getBBox();
      const id = 'study-'+wordIndex+'-letter-'+i;
      path.id = id;
      defs.append(path);
      const group = add(svg,'g');
      const bounds = {x:box.x-pad,y:box.y-pad,width:box.width+2*pad,height:box.height+2*pad};
      const mask = add(defs,'mask',{id:id+'-mask',maskUnits:'userSpaceOnUse',...bounds});
      add(mask,'rect',{...bounds,fill:'white'});
      add(group,'use',{href:'#'+id,mask:'url(#'+id+'-mask)'});
      const slices = [];
      const letterId = wordIndex * 13 + i + 1;
      for (const band of bands) {
        const left = bounds.x, right = left + bounds.width;
        const y1 = axis.y + axis.height * band.level - (left - cutCenter) * .10;
        const y2 = y1 - bounds.width * .10;
        const h = axis.height * band.thickness;
        const points = `${left},${y1} ${right},${y2} ${right},${y2+h} ${left},${y1+h}`;
        add(mask,'polygon',{points,fill:'black'});
        const clipId = id+'-slice-'+slices.length;
        const clip = add(defs,'clipPath',{id:clipId});
        add(clip,'polygon',{points});
        const strip = add(group,'g');
        add(strip,'use',{href:'#'+id,'clip-path':'url(#'+clipId+')'});
        const sliceId = letterId * 7 + slices.length + 1;
        slices.push({
          strip,
          travel: band.travel,
          f1: .54 + hashSeed(sliceId, 31) * .38,
          f2: 1.12 + hashSeed(sliceId, 32) * .54,
          p1: hashSeed(sliceId, 33) * Math.PI * 2,
          p2: hashSeed(sliceId, 34) * Math.PI * 2,
        });
      }
      return {
        group, slices, box, wordIndex,
        fx1: .39 + hashSeed(letterId, 1) * .30,
        fx2: .86 + hashSeed(letterId, 2) * .46,
        px1: hashSeed(letterId, 3) * Math.PI * 2,
        px2: hashSeed(letterId, 4) * Math.PI * 2,
        fy1: .33 + hashSeed(letterId, 5) * .28,
        fy2: .76 + hashSeed(letterId, 6) * .42,
        py1: hashSeed(letterId, 7) * Math.PI * 2,
        py2: hashSeed(letterId, 8) * Math.PI * 2,
        fw1: .29 + hashSeed(letterId, 9) * .25,
        fw2: .68 + hashSeed(letterId, 10) * .40,
        pw1: hashSeed(letterId, 11) * Math.PI * 2,
        pw2: hashSeed(letterId, 12) * Math.PI * 2,
        amp: .85 + hashSeed(letterId, 13) * .48,
      };
    });
  });

  let x=0,y=0,echoX=0,echoY=0,tx=0,ty=0,frame=0,last=0,lastDraw=0;
  let isVisible = true;
  const dialog = document.querySelector('#project-dialog');
  const isSuspended = () => reduced.matches || document.hidden || !isVisible || Boolean(dialog?.open);

  function draw(now = performance.now()) {
    const ambient = !reduced.matches;
    const t = now * .001;
    if ((!isVisible || dialog?.open) && ambient) return;

    const strength = Math.max(Math.abs(x), Math.abs(y), Math.abs(echoX), Math.abs(echoY));
    figure.classList.toggle('is-offset', strength > .001);
    if (telemetry) {
      const nextTelemetry = `X ${formatAxis(x)} · Y ${formatAxis(y)}`;
      if (nextTelemetry !== lastTelemetry) {
        lastTelemetry = nextTelemetry;
        telemetry.textContent = nextTelemetry;
      }
    }
    const compWaveX = ambient ? wave(t, .25, 0.5, .58, 2.3) : 0;
    const compWaveY = ambient ? wave(t, .22, 1.8, .49, 4.0) : 0;
    composition.style.setProperty('--study-x', (x * 1.3 + compWaveX * .75).toFixed(3) + '%');
    composition.style.setProperty('--study-y', (-y * 2.34 + compWaveY * 1.05).toFixed(3) + '%');
    composition.style.setProperty('--pointer-depth', ((x - y) * 14 + compWaveX * 12).toFixed(2) + 'px');

    letters.forEach(letter => {
      const {group, slices, box, pivotX, pivotY, wordIndex, side, amplitude} = letter;
      const u = wordIndex === 0 ? x : echoX, v = wordIndex === 0 ? y : echoY;
      // Independent per-letter underwater drift, tilt, and liquid shear/stretch.
      const wx = ambient ? wave(t, letter.fx1, letter.px1, letter.fx2, letter.px2) * letter.amp : 0;
      const wy = ambient ? wave(t, letter.fy1, letter.py1, letter.fy2, letter.py2) * letter.amp : 0;
      const ww = ambient ? wave(t, letter.fw1, letter.pw1, letter.fw2, letter.pw2) * letter.amp : 0;

      const depth = side * amplitude * (.65 * u - .35 * v) + wy * .28;
      const scale = 1 / (1 - .065 * depth);
      const stretch = ww * .052;
      const sx = scale * (1 + stretch);
      const sy = scale * (1 - stretch * .88);
      const skewX = wx * 4.2;
      const skewY = wy * 3.6;
      const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
      const offsetX = side * amplitude * u * box.height * .091 + wx * box.height * .055;
      const offsetY = -amplitude * v * box.height * .07 + wy * box.height * .072;
      const angle = side * amplitude * 3.6 * (.65 * u + .35 * v) + ww * 3.4;

      group.setAttribute(
        'transform',
        `translate(${offsetX.toFixed(2)} ${offsetY.toFixed(2)}) rotate(${angle.toFixed(3)} ${pivotX.toFixed(2)} ${pivotY.toFixed(2)}) translate(${cx.toFixed(2)} ${cy.toFixed(2)}) skewX(${skewX.toFixed(3)}) skewY(${skewY.toFixed(3)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`
      );
      group.setAttribute('opacity', (1 - .10 * strength - .27 * Math.max(-depth, 0)).toFixed(4));

      slices.forEach(s => {
        const shift = box.height * s.travel * amplitude;
        const sw = ambient ? wave(t, s.f1, s.p1, s.f2, s.p2) : 0;
        const sxOff = u * shift + sw * box.height * s.travel * .78;
        const syOff = -v * shift * .45 + sw * box.height * Math.abs(s.travel) * .28;
        s.strip.setAttribute('transform', `translate(${sxOff.toFixed(2)} ${syOff.toFixed(2)})`);
      });
    });
  }
  // Scrolling moves both words on one depth plane around their shared center.
  function updateDepth() {
    const bounds = figure.getBoundingClientRect();
    const distance = (innerHeight - bounds.top - bounds.bottom) / (innerHeight + bounds.height);
    const progress = Math.max(-1, Math.min(1, distance));
    composition.style.setProperty('--study-depth', (progress * 60) + 'px');
  }
  updateDepth();
  window.addEventListener('scroll', updateDepth, {passive:true});
  window.addEventListener('resize', updateDepth);
  new ResizeObserver(updateDepth).observe(document.body);
  measureWords();
  const observer = new ResizeObserver(() => { measureWords(); draw(); });
  words.forEach(svg => observer.observe(svg));
  function stop() {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  function schedule() {
    if (!frame && !isSuspended()) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function tick(time) {
    if (isSuspended()) {
      frame = 0;
      return;
    }
    const dt = Math.min(64, Math.max(0, time - last));
    const ease = 1 - Math.exp(-dt / 150);
    const echoEase = 1 - Math.exp(-dt / 220);
    last = time;
    x += (tx - x) * ease; y += (ty - y) * ease;
    echoX += (x - echoX) * echoEase; echoY += (y - echoY) * echoEase;
    const active = Math.max(Math.abs(tx - x), Math.abs(ty - y), Math.abs(x - echoX), Math.abs(y - echoY)) > 0.002;
    if (active || time - lastDraw >= 32) {
      lastDraw = time;
      draw(time);
    }
    frame = requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      isVisible = entry.isIntersecting;
      if (isVisible) schedule();
      else stop();
    }, { rootMargin: '240px 0px' }).observe(figure);
  }
  if (dialog) {
    new MutationObserver(() => {
      if (dialog.open) stop();
      else schedule();
    }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }
  function update(event) {
    if (isSuspended()) return;
    tx = Math.max(-1, Math.min(1, 2 * event.clientX / innerWidth - 1));
    ty = Math.max(-1, Math.min(1, 1 - 2 * event.clientY / innerHeight));
    schedule();
  }
  window.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') update(e); }, {passive:true});
  window.addEventListener('pointerdown', e => {
    if (e.isPrimary && e.pointerType !== 'mouse') update(e);
  }, {capture:true, passive:true});
  figure.addEventListener('pointermove', e => { if (e.pointerType === 'pen') update(e); }, {passive:true});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else schedule();
  });
  reduced.addEventListener('change', () => {
    stop();
    x = y = echoX = echoY = tx = ty = 0;
    draw();
    schedule();
  });
  draw();
  schedule();
}
