import { projects, archiveProjects, previousProjects } from './projects.js?v=20270102a';

// Disable context menu and media drag globally.
document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('dragstart', event => {
  if (event.target?.closest?.('img, video, picture, svg, .project-image, .archive-card, .detail-media')) {
    event.preventDefault();
  }
});

function enableDragScroll(rail, withFade = false) {
  if (!rail || rail._dragBound) return;
  rail._dragBound = true;

  const updateFade = () => {
    if (!withFade) return;
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const pad = parseFloat(getComputedStyle(rail).paddingLeft) || 32;
    const fadeSize = Math.round(pad * 2.4);
    rail.style.setProperty('--rail-fade-l', rail.scrollLeft > 2 ? `${fadeSize}px` : '0px');
    rail.style.setProperty('--rail-fade-r', max > 2 && rail.scrollLeft < max - 2 ? `${fadeSize}px` : '0px');
  };

  if (withFade) {
    rail.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade, { passive: true });
    requestAnimationFrame(updateFade);
  }

  let isDown = false;
  let moved = false;
  let startX = 0;
  let startScroll = 0;
  let velocity = 0; // px per ms
  let lastX = 0;
  let lastT = 0;
  let glideRaf = 0;

  const stopGlide = () => {
    if (glideRaf) {
      cancelAnimationFrame(glideRaf);
      glideRaf = 0;
    }
    rail.classList.remove('is-gliding');
  };

  rail.addEventListener('wheel', stopGlide, { passive: true });

  const startGlide = initialVelocity => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let v = Math.max(-4.2, Math.min(4.2, initialVelocity));
    if (Math.abs(v) < 0.08) return;
    rail.classList.add('is-gliding');
    let prevT = performance.now();
    const step = now => {
      const dt = Math.min(32, now - prevT);
      prevT = now;
      const before = rail.scrollLeft;
      rail.scrollLeft = before - v * dt;
      updateFade();
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const hitEdge = rail.scrollLeft <= 0 || rail.scrollLeft >= max || Math.abs(rail.scrollLeft - before) < 0.1;
      v *= Math.pow(0.935, dt / 16.67);
      if (hitEdge || Math.abs(v) < 0.03) {
        stopGlide();
        return;
      }
      glideRaf = requestAnimationFrame(step);
    };
    glideRaf = requestAnimationFrame(step);
  };

  const onMove = event => {
    if (!isDown) return;
    const now = performance.now();
    const dxTotal = event.clientX - startX;
    if (!moved && Math.abs(dxTotal) > 3) {
      moved = true;
    }
    if (moved) {
      event.preventDefault();
      rail.scrollLeft = startScroll - dxTotal;
      updateFade();
      const dt = now - lastT;
      if (dt > 0) {
        const instV = (event.clientX - lastX) / dt;
        velocity = velocity * 0.45 + instV * 0.55;
      }
    }
    lastX = event.clientX;
    lastT = now;
  };

  const onUp = () => {
    if (!isDown) return;
    isDown = false;
    rail.classList.remove('is-dragging');
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    if (moved) {
      const suppressClick = e => { e.preventDefault(); e.stopPropagation(); };
      rail.addEventListener('click', suppressClick, { capture: true, once: true });
      setTimeout(() => rail.removeEventListener('click', suppressClick, { capture: true }), 80);
      // Only glide if pointer was still moving right before release
      if (performance.now() - lastT < 90) startGlide(velocity);
    }
  };

  rail.addEventListener('mousedown', event => {
    if (event.button !== 0) return;
    stopGlide();
    isDown = true;
    moved = false;
    startX = lastX = event.clientX;
    startScroll = rail.scrollLeft;
    lastT = performance.now();
    velocity = 0;
    rail.classList.add('is-dragging');
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  });
}
import { mountTypeStudy } from './type-study.js?v=20261222b';

const grid = document.querySelector('#project-grid');
const archive = document.querySelector('#project-archive');
const archiveToggle = document.querySelector('#toggle-archive');
const archiveToggleLabel = archiveToggle.querySelector('[data-roll-label]');
const dialog = document.querySelector('#project-dialog');
const texture = document.querySelector('.form-texture');
const dialogContent = document.querySelector('#dialog-content');
const header = document.querySelector('.site-header');
const entryNotice = document.querySelector('#entry-notice');
const navigation = [...header.querySelectorAll('nav a')];

const mobileHeader = matchMedia('(max-width: 700px)');
const headerNav = header.querySelector('nav');
let scrollAnchor = 0;

function updateHeader() {
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const y = Math.max(0, Math.min(window.scrollY, maxScroll));
  const scrolled = y > 8;
  let compact = scrolled;
  if (mobileHeader.matches && compact) {
    const wasCompact = header.classList.contains('is-compact');
    scrollAnchor = wasCompact ? Math.max(scrollAnchor, y) : Math.min(scrollAnchor, y);
    compact = wasCompact ? scrollAnchor - y < 8 : y - scrollAnchor >= 8;
    if (compact !== wasCompact) scrollAnchor = y;
  } else {
    scrollAnchor = y;
  }
  header.classList.toggle('is-scrolled', scrolled);
  header.classList.toggle('is-compact', compact);
  headerNav.inert = mobileHeader.matches && compact;
}

mobileHeader.addEventListener('change', updateHeader);
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('pageshow', updateHeader);
updateHeader();
let lastProjectButton;
let openedByPointer = false;
let closedByPointer = false;

function setRollingLabel(slot, label = slot.textContent.trim()) {
  const track = document.createElement('span');
  track.className = 'roll-label-track';
  const normal = document.createElement('span');
  const accent = document.createElement('span');
  normal.textContent = accent.textContent = label;
  accent.setAttribute('aria-hidden', 'true');
  track.append(normal, accent);
  slot.replaceChildren(track);
}

function projectEntry(project, className, content, hasDetail = true) {
  const entry = document.createElement(hasDetail ? 'button' : 'div');
  entry.className = className;
  entry.dataset.id = project.id;
  entry.innerHTML = content;
  if (hasDetail) {
    entry.type = 'button';
    entry.setAttribute('aria-haspopup', 'dialog');
    entry.setAttribute('aria-label', `查看${project.listTitle || project.title}项目详情`);
    entry.addEventListener('click', event => openProject(project, entry, event.detail > 0));
  } else {
    entry.tabIndex = 0;
  }
  entry.setAttribute('aria-describedby', entry.querySelector('.project-preview-facts, .archive-facts').id);
  return entry;
}

function bindImageSkeleton(container, img) {
  if (!container || !img) return;
  if (img.complete && img.naturalWidth > 0) return;
  container.classList.add('is-loading');
  const finish = () => container.classList.remove('is-loading');
  img.addEventListener('load', finish, { once: true });
  img.addEventListener('error', finish, { once: true });
}

function bindVideoSkeleton(container, videoEl, posterSrc, waitPosterOnly = false) {
  if (!container || !videoEl) return;
  container.classList.add('is-loading');
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    container.classList.remove('is-loading');
  };
  if (posterSrc) {
    const probe = new Image();
    probe.src = posterSrc;
    const decodeAndFinish = () => {
      if (typeof probe.decode === 'function') {
        probe.decode().catch(() => {}).finally(finish);
      } else {
        finish();
      }
    };
    if (probe.complete && probe.naturalWidth > 0) {
      decodeAndFinish();
    } else {
      probe.addEventListener('load', decodeAndFinish, { once: true });
      probe.addEventListener('error', finish, { once: true });
    }
    if (waitPosterOnly) return;
  }
  if (videoEl.readyState >= 2) {
    finish();
    return;
  }
  videoEl.addEventListener('loadeddata', finish, { once: true });
  videoEl.addEventListener('error', finish, { once: true });
}

grid.replaceChildren();
for (const project of projects) {
  const priority = project.number === '01' ? 'fetchpriority="high"' : 'loading="lazy"';
  const button = projectEntry(project, 'project-card roll-trigger', `
    <span class="project-image">${project.image ? `<img src="${project.image}" alt="${project.alt}" ${priority}>` : ''}</span>
    <span class="project-panel">
      <span class="project-meta">
        <span><span class="project-title" data-roll-label>${project.title}</span><span class="project-subtitle">${project.subtitle}</span></span>
        <span class="project-number mono">${project.number} /</span>
        <span class="project-case-link roll-trigger" aria-hidden="true"><span data-roll-label>查看案例</span></span>
      </span>
      <span class="project-preview-facts" id="${project.id}-preview-facts">
        <span class="project-preview-role"><span class="fact-label">${project.role ? '职责' : '设计内容'}</span><span>${project.previewRole || project.role || project.scope}</span></span>
        <span class="project-preview-footer">
          ${project.year ? `<span class="project-preview-year"><span class="fact-label">年份</span><span>${project.year}</span></span>` : ''}
        </span>
      </span>
    </span>
  `);
  bindImageSkeleton(button.querySelector('.project-image'), button.querySelector('.project-image img'));
  grid.append(button);
}

let archiveDividerInserted = false;
for (const project of archiveProjects.filter(p => !p.hidden)) {
  const count = project.works?.length;
  if (count && !archiveDividerInserted) {
    const divider = document.createElement('div');
    divider.className = 'archive-divider';
    divider.setAttribute('role', 'separator');
    divider.setAttribute('aria-hidden', 'true');
    archive.append(divider);
    archiveDividerInserted = true;
  }
  const deckMarkup = count
    ? '<span class="archive-deck-layer archive-deck-layer--back" aria-hidden="true"></span><span class="archive-deck-layer archive-deck-layer--mid" aria-hidden="true"></span>'
    : '';
  const row = projectEntry(project, count ? 'archive-card is-collection' : 'archive-card', `
    ${deckMarkup}
    <span class="archive-card-surface">
      ${project.image ? `<img src="${project.image}" alt="" loading="lazy"${project.imagePosition ? ` style="object-position: ${project.imagePosition}"` : ''}>` : ''}
      <span class="glass-pill archive-number mono">${project.number}</span>
      ${count ? `<span class="glass-pill archive-count mono"><svg class="archive-collection-icon" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 5.2L7 2.5L12 5.2L7 7.9L2 5.2Z"/><path d="M2 8.2L7 10.9L12 8.2"/></svg><span>${count} ${project.countUnit}</span></span>` : ''}
      <span class="glass-pill archive-caption">
        <span class="archive-title"><span class="archive-title-text">${project.title}</span></span>
        <span class="archive-facts" id="${project.id}-archive-facts"><span class="archive-description">${(project.previewRole || '').replace(/[。.]+$/, '')}</span></span>
      </span>
    </span>
  `);
  archive.append(row);
}

for (const link of document.querySelectorAll('a.email')) {
  const label = document.createElement('span');
  label.dataset.rollLabel = '';
  label.textContent = link.textContent;
  link.replaceChildren(label);
  link.classList.add('roll-trigger');
}

document.querySelectorAll('[data-roll-label]').forEach(slot => setRollingLabel(slot));

// The shared CSS duration tokens are expressed in milliseconds.
const motionStyles = getComputedStyle(document.documentElement);
const quickDuration = parseFloat(motionStyles.getPropertyValue('--motion-quick'));
const standardDuration = parseFloat(motionStyles.getPropertyValue('--motion-standard'));

// Action pills pulse once per activation, including keyboard and touch clicks.
for (const pill of document.querySelectorAll('.press-flash')) {
  let releaseTimer;
  pill.addEventListener('click', () => {
    clearTimeout(releaseTimer);
    pill.classList.add('is-flashing');
    releaseTimer = setTimeout(() => pill.classList.remove('is-flashing'), standardDuration);
  });
}

function setArchiveExpanded(expanded) {
  archiveToggle.setAttribute('aria-expanded', String(expanded));
  archive.closest('.archive-reveal').inert = !expanded;
  setRollingLabel(archiveToggleLabel, expanded ? '收起更多项目' : '展开更多项目');
}

archiveToggle.addEventListener('click', () => setArchiveExpanded(archiveToggle.getAttribute('aria-expanded') !== 'true'));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function measureArchiveCaption(card) {
  if (!card.clientWidth) return;
  const description = card.querySelector('.archive-description');
  const titleText = card.querySelector('.archive-title-text') || card.querySelector('.archive-title');
  const available = Math.max(1, card.clientWidth * 0.75 - 24);
  const titleOverflow = Math.max(0, titleText.offsetWidth - available);
  const overflow = Math.max(0, description.offsetWidth - available);
  card.style.setProperty('--title-width', Math.min(titleText.offsetWidth, available) + 'px');
  card.style.setProperty('--title-travel', -titleOverflow + 'px');
  card.style.setProperty('--title-duration', Math.max(1.2, titleOverflow / 28) + 's');
  card.style.setProperty('--description-width', Math.min(description.offsetWidth, available) + 'px');
  card.style.setProperty('--summary-travel', -overflow + 'px');
  card.style.setProperty('--summary-duration', Math.max(1, overflow / 32) + 's');
  card.classList.toggle('has-long-title', titleOverflow > 0);
  card.classList.toggle('has-long-description', overflow > 0);
}
const captionObserver = new ResizeObserver(entries => {
  for (const entry of entries) measureArchiveCaption(entry.target);
});
const archiveCards = [...archive.querySelectorAll('.archive-card')];
for (const card of archiveCards) captionObserver.observe(card);
document.fonts.ready.then(() => archiveCards.forEach(measureArchiveCaption));

const navSections = navigation.map(link => document.querySelector(link.hash));
let currentLink;

function alignNavigationIndicator() {
  if (!currentLink) return;
  headerNav.style.setProperty('--active-x', currentLink.offsetLeft + 'px');
  headerNav.style.setProperty('--active-width', currentLink.offsetWidth + 'px');
}

function updateNavigation() {
  // A section becomes current once its top passes 40% of the area below the floating chrome.
  const noticeHeight = entryNotice && !entryNotice.hidden && !entryNotice.classList.contains('is-dismissed') ? entryNotice.offsetHeight : 0;
  const chromeHeight = header.offsetHeight + noticeHeight;
  const marker = chromeHeight + (window.innerHeight - chromeHeight) * 0.4;
  const atBottom = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atBottom ? navigation.length - 1 :
    navSections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
  const nextLink = navigation[Math.max(0, index)];
  if (nextLink === currentLink) return;
  for (const link of navigation) {
    if (link === nextLink) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  currentLink = nextLink;
  alignNavigationIndicator();
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
const navObserver = new ResizeObserver(alignNavigationIndicator);
for (const link of navigation) navObserver.observe(link);
navObserver.observe(headerNav);
window.addEventListener('pageshow', updateNavigation);
const layoutObserver = new ResizeObserver(updateNavigation);
for (const section of document.querySelector('main').children) layoutObserver.observe(section);
updateNavigation();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function projectFacts(project) {
  const facts = element('dl', 'detail-facts');
  function row(label, content) {
    if (!content) return;
    const pair = element('div');
    const value = element('dd');
    value.append(content);
    pair.append(element('dt', '', label), value);
    facts.append(pair);
  }
  row('职责', project.role);
  row('设计内容', project.scope);
  row('项目时间', project.timeline || project.year);
  row('技术与工具', project.workflow);
  if (/^https?:\/\//i.test(project.liveUrl?.trim())) {
    const link = element('a', 'detail-live', '访问项目');
    link.href = project.liveUrl.trim();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    row('Live', link);
  }
  return facts;
}

function detailMedia(media) {
  const figure = element('figure', 'detail-media');
  const video = media.type === 'video';
  figure.dataset.type = video ? 'video' : 'image';
  const label = media.alt || media.caption || (video ? '项目视频' : '项目图');
  let content;
  if (!media.src) {
    content = element('div', 'detail-media-slot');
    content.setAttribute('role', 'img');
    content.setAttribute('aria-label', label + '占位');
    if (media.ratio) content.style.aspectRatio = media.ratio;
    if (video) {
      content.classList.add('is-video-slot');
      const playBtn = element('span', 'detail-video-play');
      playBtn.setAttribute('aria-hidden', 'true');
      playBtn.innerHTML = '<svg viewBox="0 0 16 18" fill="currentColor" focusable="false"><path d="M0 0L16 9L0 18Z"/></svg>';
      content.append(playBtn);
      if (media.duration) {
        const badge = element('span', 'detail-video-duration mono', media.duration);
        badge.setAttribute('aria-hidden', 'true');
        content.append(badge);
      }
    }
    if (media.label) content.append(element('span', 'detail-slot-label', media.label));
  } else if (video) {
    const videoEl = element('video');
    videoEl.playsInline = true;
    if (media.width && media.height) videoEl.style.aspectRatio = media.width + ' / ' + media.height;
    videoEl.setAttribute('aria-label', label);
    if (media.poster) videoEl.poster = media.poster;
    videoEl.src = media.src;
    if (media.loop) {
      videoEl.muted = true;
      videoEl.loop = true;
      videoEl.autoplay = !reducedMotion.matches;
      videoEl.controls = false;
      videoEl.preload = reducedMotion.matches ? 'metadata' : 'auto';
      figure.dataset.loop = 'true';
      bindVideoSkeleton(figure, videoEl, media.poster);
      content = videoEl;
    } else {
      videoEl.controls = false;
      videoEl.preload = 'metadata';
      const shell = element('div', 'detail-video-shell');
      bindVideoSkeleton(shell, videoEl, media.poster, Boolean(media.poster));
      const overlay = element('button', 'detail-video-overlay');
      overlay.type = 'button';
      overlay.setAttribute('aria-label', `播放${label}`);
      const playBtn = element('span', 'detail-video-play');
      playBtn.setAttribute('aria-hidden', 'true');
      playBtn.innerHTML = '<svg viewBox="0 0 16 18" fill="currentColor" focusable="false"><path d="M0 0L16 9L0 18Z"/></svg>';
      overlay.append(playBtn);
      const badge = element('span', 'detail-video-duration mono', media.duration || '');
      badge.setAttribute('aria-hidden', 'true');
      if (!media.duration) badge.hidden = true;
      overlay.append(badge);
      videoEl.addEventListener('loadedmetadata', () => {
        if (!Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;
        const total = Math.round(videoEl.duration);
        const mins = String(Math.floor(total / 60)).padStart(2, '0');
        const secs = String(total % 60).padStart(2, '0');
        badge.textContent = `${mins}:${secs}`;
        badge.hidden = false;
      });
      overlay.addEventListener('click', () => {
        shell.classList.add('is-playing');
        videoEl.controls = true;
        videoEl.play().catch(() => {});
      });
      videoEl.addEventListener('ended', () => {
        shell.classList.remove('is-playing');
        videoEl.controls = false;
        videoEl.currentTime = 0;
      });
      shell.append(videoEl, overlay);
      content = shell;
      if (media.playlist?.length) {
        const playlistNav = element('div', 'detail-video-playlist collection-index-rail');
        playlistNav.setAttribute('role', 'group');
        playlistNav.setAttribute('aria-label', '切换篇章视频');
        const buttons = media.playlist.map((track, idx) => {
          const btn = element('button', 'collection-pill detail-playlist-item roll-trigger');
          btn.type = 'button';
          btn.setAttribute('aria-pressed', String(idx === 0));
          const icon = element('span', 'collection-pill-icon');
          icon.setAttribute('aria-hidden', 'true');
          icon.innerHTML = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.25 3.1L10.75 7L4.25 10.9V3.1Z"/></svg>';
          const match = track.label.match(/^(\d+)\s+(.+)$/);
          if (match) {
            const numEl = element('span', 'collection-pill-num mono', match[1]);
            const titleEl = element('span', 'collection-pill-title', match[2]);
            numEl.setAttribute('data-roll-label', '');
            titleEl.setAttribute('data-roll-label', '');
            setRollingLabel(numEl, match[1]);
            setRollingLabel(titleEl, match[2]);
            btn.append(icon, numEl, titleEl);
          } else {
            const titleEl = element('span', 'collection-pill-title', track.label);
            titleEl.setAttribute('data-roll-label', '');
            setRollingLabel(titleEl, track.label);
            btn.append(icon, titleEl);
          }
          btn.addEventListener('click', () => {
            buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
            if (playlistNav.scrollWidth > playlistNav.clientWidth + 2) {
              const targetLeft = Math.max(0, btn.offsetLeft - (playlistNav.clientWidth - btn.offsetWidth) / 2);
              playlistNav.scrollTo({ left: targetLeft, behavior: 'smooth' });
            }
            const changed = videoEl.getAttribute('src') !== track.src;
            if (changed) {
              if (track.poster) videoEl.poster = track.poster;
              if (track.duration) {
                badge.textContent = track.duration;
                badge.hidden = false;
              }
              shell.classList.add('is-loading');
              const doneSwitch = () => shell.classList.remove('is-loading');
              videoEl.addEventListener('loadeddata', doneSwitch, { once: true });
              videoEl.addEventListener('error', doneSwitch, { once: true });
              videoEl.src = track.src;
              videoEl.load();
            }
            shell.classList.add('is-playing');
            videoEl.controls = true;
            videoEl.play().catch(() => {});
          });
          return btn;
        });
        playlistNav.append(...buttons);
        enableDragScroll(playlistNav, false);
        figure.append(content, playlistNav);
        if (media.caption) figure.append(element('figcaption', '', media.caption));
        return figure;
      }
    }
  } else {
    content = element('img');
    content.loading = 'lazy';
    content.alt = label;
    if (media.width && media.height) {
      content.width = media.width;
      content.height = media.height;
    }
    content.src = media.src;
    bindImageSkeleton(figure, content);
    if (media.crop) {
      const [sourceWidth, sourceHeight, x, y, width, height] = media.crop;
      const window = element('div', 'detail-crop');
      window.style.aspectRatio = `${width} / ${height}`;
      window.style.setProperty('--crop-ratio', width / height);
      content.style.width = `${100 * sourceWidth / width}%`;
      content.style.transform = `translate(${-100 * x / sourceWidth}%, ${-100 * y / sourceHeight}%)`;
      window.append(content);
      content = window;
    }
  }
  figure.append(content);
  if (media.caption) figure.append(element('figcaption', '', media.caption));
  return figure;
}

function appendWork(container, work, isCollection) {
  const overview = element('div', 'detail-overview');
  const intro = element('div', 'detail-intro');
  if (isCollection) intro.append(element('h3', 'detail-work-title', work.title));
  const summary = work.description || work.subtitle;
  if (summary) intro.append(element('p', '', summary));
  overview.append(intro, projectFacts(work));
  container.append(overview, detailMedia(work.lead || { type: 'image' }));

  for (const section of work.sections || []) {
    const story = element('section', 'detail-story');
    const copy = element('div', 'detail-story-copy');
    copy.append(element(isCollection ? 'h4' : 'h3', 'detail-story-title', section.title), element('p', '', section.body));
    const media = element(section.caption ? 'figure' : 'div', 'detail-story-media');
    if (section.layout) story.classList.add('detail-story-' + section.layout);
    if (section.media.length === 2 && section.media.every(item => item.crop)) media.classList.add('detail-crop-pair');
    if (section.canvas) {
      const [width, height] = section.canvas;
      media.classList.add('detail-composition');
      media.style.setProperty('--canvas-ratio', width + ' / ' + height);
      for (const item of section.media) {
        const figure = detailMedia(item);
        const [x, y, w, h] = item.box;
        figure.style.setProperty('--left', (100 * x / width) + '%');
        figure.style.setProperty('--top', (100 * y / height) + '%');
        figure.style.setProperty('--width', (100 * w / width) + '%');
        figure.style.setProperty('--ratio', w + ' / ' + h);
        media.append(figure);
      }
    } else if (section.layout === 'stage-pair') {
      const stage = element('div', 'detail-stage-box');
      stage.append(...section.media.map(detailMedia));
      media.append(stage);
    } else {
      media.append(...section.media.map(detailMedia));
    }
    if (section.caption && !section.canvas && section.layout !== 'stage-pair') media.append(element('figcaption', 'detail-group-caption', section.caption));
    story.append(copy, media);
    if (section.caption && section.canvas) story.append(element('p', 'detail-composition-caption', section.caption));
    if (section.caption && section.layout === 'stage-pair') story.append(element('p', 'detail-stage-caption', section.caption));
    container.append(story);
    for (const extra of section.afterMedia || []) {
      const figure = detailMedia(extra);
      figure.classList.add('detail-after-media');
      container.append(figure);
    }
  }
}

function renderMediaGroup(group) {
  if (!group?.items?.length) return null;
  const wrap = element(group.caption ? 'figure' : 'div', 'detail-extra-block');
  const grid = element('div', 'detail-extra-grid');
  grid.style.setProperty('--extra-cols', String(group.cols || 2));
  for (const item of group.items) {
    const media = detailMedia({ ...item, ratio: item.ratio || group.ratio });
    grid.append(media);
  }
  wrap.append(grid);
  if (group.caption) wrap.append(element('figcaption', 'detail-group-caption', group.caption));
  return wrap;
}

function getWorkThumbSrc(work) {
  if (!work) return '';
  if (work.thumb) return work.thumb;
  if (work.poster) return work.poster;
  if (work.lead?.poster) return work.lead.poster;
  if (work.lead?.type === 'image' && work.lead.src) return work.lead.src;
  const firstImg = work.media?.find(item => item.type === 'image' && item.src);
  return firstImg?.src || '';
}

function createCollectionIndex(works, onSelect, initialActive = -1) {
  const nav = element('nav', 'collection-index');
  nav.setAttribute('aria-label', '合集目录');
  const rail = element('div', 'collection-index-rail');
  const buttons = works.map((work, idx) => {
    const btn = element('button', 'collection-pill roll-trigger');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(idx === initialActive));
    const icon = element('span', 'collection-pill-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 5.2L7 2.5L12 5.2L7 7.9L2 5.2Z"/><path d="M2 8.2L7 10.9L12 8.2"/></svg>';
    const numText = String(idx + 1).padStart(2, '0');
    const numEl = element('span', 'collection-pill-num mono', numText);
    const titleEl = element('span', 'collection-pill-title', work.title);
    numEl.setAttribute('data-roll-label', '');
    titleEl.setAttribute('data-roll-label', '');
    setRollingLabel(numEl, numText);
    setRollingLabel(titleEl, work.title);
    btn.append(icon, numEl, titleEl);
    btn.addEventListener('click', () => onSelect(idx, btn));
    return btn;
  });
  rail.append(...buttons);
  nav.append(rail);
  nav._buttons = buttons;
  nav._rail = rail;
  enableDragScroll(rail, false);
  return nav;
}

function setActiveCollectionPill(nav, activeIndex, scrollRail = false) {
  if (!nav?._buttons) return;
  const rail = nav._rail;
  nav._buttons.forEach((btn, idx) => {
    const active = idx === activeIndex;
    btn.setAttribute('aria-pressed', String(active));
    if (active && scrollRail && rail && rail.scrollWidth > rail.clientWidth + 1 && nav.classList.contains('is-stuck')) {
      const targetLeft = btn.offsetLeft - (rail.clientWidth - btn.offsetWidth) / 2;
      rail.scrollTo({
        left: Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, targetLeft)),
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
      });
    }
  });
}

let collectionScrollLockUntil = 0;

function scrollToCollectionSection(target) {
  if (!target) return;
  const toolbar = dialog.querySelector('.dialog-toolbar');
  const indexNav = dialogContent.querySelector('.collection-index');
  const stickyPad = indexNav && !indexNav.classList.contains('is-stuck') ? 20 : 0;
  const offset = (toolbar?.offsetHeight || 0) + (indexNav?.offsetHeight || 0) + stickyPad + 16;
  const top = target.getBoundingClientRect().top - dialog.getBoundingClientRect().top + dialog.scrollTop - offset;
  collectionScrollLockUntil = reducedMotion.matches ? 0 : performance.now() + 700;
  dialog.scrollTo({ top: Math.max(0, top), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

function renderCollectionFlow(fragment, project) {
  const sections = [];
  const indexNav = createCollectionIndex(project.works, idx => {
    setActiveCollectionPill(indexNav, idx);
    scrollToCollectionSection(sections[idx]);
  }, 0);
  indexNav.dataset.mode = 'scrollspy';
  fragment.append(indexNav);

  project.works.forEach((work, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const sec = element('section', 'detail-work detail-work-flow');
    sec.id = `collection-work-${idx}`;
    const header = element('header', 'collection-work-header');
    const titleWrap = element('div', 'collection-work-heading');
    titleWrap.append(
      element('span', 'collection-work-num mono', `${num} /`),
      element('h3', 'detail-work-title', work.title)
    );
    header.append(titleWrap);
    if (work.meta || work.scope) header.append(element('p', 'collection-work-meta', work.meta || work.scope));
    sec.append(header);

    if (work.description) sec.append(element('p', 'collection-work-summary', work.description));
    if (work.lead) sec.append(detailMedia(work.lead));
    const extras = Array.isArray(work.extraMedia) ? work.extraMedia : [work.extraMedia];
    for (const group of extras) {
      const extra = renderMediaGroup(group);
      if (extra) sec.append(extra);
    }
    sections.push(sec);
    fragment.append(sec);
  });
}

function renderCollectionTheater(fragment, project) {
  const stageSection = element('section', 'collection-theater');
  const stageBox = element('div', 'theater-stage');
  const stageBadge = element('span', 'theater-stage-badge');
  const stageMediaHost = element('div', 'theater-stage-media');
  const stageCaption = element('p', 'detail-group-caption theater-stage-caption');
  stageBox.append(stageMediaHost, stageBadge);
  stageSection.append(stageBox, stageCaption);

  const gridSection = element('section', 'collection-theater-grid-section');
  gridSection.append(element('h3', 'detail-story-title', '演出索引与现场剧照'));
  const grid = element('div', 'theater-grid');
  const cards = [];

  let indexNav;
  function selectChapter(idx, fromIndex = false) {
    const work = project.works[idx];
    const num = String(idx + 1).padStart(2, '0');
    setActiveCollectionPill(indexNav, idx, true);
    cards.forEach((c, i) => c.setAttribute('aria-pressed', String(i === idx)));
    stageBadge.innerHTML = '';
    stageBadge.append(
      element('span', 'mono', `${num} /`),
      element('span', '', work.title)
    );
    stageMediaHost.replaceChildren(detailMedia({
      type: 'video',
      src: work.videoSrc || '',
      poster: work.poster || '',
      duration: work.duration || '',
      label: work.videoSrc ? '' : '16:9 现场主播放器（支持上方篇章与下方剧照联动切换）',
      alt: work.title
    }));
    stageCaption.textContent = `${work.title} — ${work.description || work.scope || ''}`;
    const topLimit = (dialog.querySelector('.dialog-toolbar')?.offsetHeight || 64) + (indexNav?.offsetHeight || 0) + 16;
    if (fromIndex && stageSection.getBoundingClientRect().top < topLimit) {
      scrollToCollectionSection(stageSection);
    }
  }

  indexNav = createCollectionIndex(project.works, idx => selectChapter(idx, true), 0);
  indexNav.dataset.mode = 'theater';
  fragment.append(indexNav, stageSection);

  project.works.forEach((work, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const card = element('button', 'theater-card');
    card.type = 'button';
    card.setAttribute('aria-pressed', String(idx === 0));
    const thumb = element('div', 'theater-card-thumb');
    if (work.poster) {
      const img = element('img');
      img.src = work.poster;
      img.alt = work.title;
      img.loading = 'lazy';
      thumb.append(img);
    }
    if (work.duration) thumb.append(element('span', 'theater-card-duration mono', work.duration));
    const meta = element('div', 'theater-card-meta');
    meta.append(
      element('span', 'theater-card-title', `${num} / ${work.title}`),
      element('span', 'theater-card-scope', work.scope || '')
    );
    card.append(thumb, meta);
    card.addEventListener('click', () => selectChapter(idx, true));
    cards.push(card);
    grid.append(card);
  });

  gridSection.append(grid);
  fragment.append(gridSection);

  for (const gal of project.gallerySections || []) {
    const gSec = element('section', 'collection-gallery-extra');
    if (gal.title) gSec.append(element('h3', 'detail-story-title', gal.title));
    for (const group of gal.groups || []) {
      const rendered = renderMediaGroup(group);
      if (rendered) gSec.append(rendered);
    }
    fragment.append(gSec);
  }

  selectChapter(0, false);
}

function renderCollectionGallery(fragment, project) {
  const sections = [];
  const indexNav = createCollectionIndex(project.works, idx => {
    setActiveCollectionPill(indexNav, idx);
    scrollToCollectionSection(sections[idx]);
  }, 0);
  indexNav.dataset.mode = 'scrollspy';
  fragment.append(indexNav);

  project.works.forEach((work, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const sec = element('section', 'detail-work detail-work-gallery');
    sec.id = `collection-work-${idx}`;
    const header = element('header', 'collection-work-header');
    const titleWrap = element('div', 'collection-work-heading');
    titleWrap.append(
      element('span', 'collection-work-num mono', `${num} /`),
      element('h3', 'detail-work-title', work.title)
    );
    header.append(titleWrap);
    if (work.meta || work.scope) header.append(element('p', 'collection-work-meta', work.meta || work.scope));
    sec.append(header);

    if (work.description) sec.append(element('p', 'collection-work-summary', work.description));
    if (work.lead) sec.append(detailMedia(work.lead));

    const grid = element('div', work.plateLayout === 'rail' ? 'collection-plates-grid is-rail' : 'collection-plates-grid');
    if (work.plateLayout === 'rail') {
      if (work.plateRailCols) grid.style.setProperty('--rail-cols', String(work.plateRailCols));
      if (work.plateRailColsMobile) grid.style.setProperty('--rail-cols-mobile', String(work.plateRailColsMobile));
    } else {
      grid.style.setProperty('--plate-cols', String(work.cols || 3));
    }
    for (const plate of work.plates || []) {
      grid.append(detailMedia({ type: 'image', src: plate.src || '', ratio: work.ratio || '4 / 5', label: plate.label, caption: plate.caption }));
    }
    if (work.plateLayout === 'rail') enableDragScroll(grid, true);
    sec.append(grid);

    const extras = Array.isArray(work.extraMedia) ? work.extraMedia : [work.extraMedia];
    for (const group of extras) {
      const extra = renderMediaGroup(group);
      if (extra) sec.append(extra);
    }
    sections.push(sec);
    fragment.append(sec);
  });
}

function projectDetail(project) {
  const fragment = document.createDocumentFragment();
  const titleText = project.detailTitle || project.title;
  const title = element('h2', 'detail-title');
  title.id = 'dialog-title';
  const separatorMatch = titleText.match(/^(.*?\s+[—-])\s+(.+)$/);
  if (separatorMatch) {
    title.append(
      element('span', 'detail-title-part', separatorMatch[1]),
      document.createTextNode(' '),
      element('span', 'detail-title-part', separatorMatch[2])
    );
  } else {
    title.textContent = titleText;
  }
  fragment.append(title);
  if (project.works?.length) {
    const overview = element('div', 'detail-overview');
    overview.append(element('p', 'detail-intro', project.description || project.previewRole));
    const facts = projectFacts(project);
    if (facts.childElementCount) overview.append(facts);
    fragment.append(overview);
    if (project.collectionLayout === 'flow') renderCollectionFlow(fragment, project);
    else if (project.collectionLayout === 'theater') renderCollectionTheater(fragment, project);
    else if (project.collectionLayout === 'gallery') renderCollectionGallery(fragment, project);
    else {
      for (const work of project.works) {
        const section = element('section', 'detail-work');
        appendWork(section, work, true);
        fragment.append(section);
      }
    }
  } else {
    appendWork(fragment, project, false);
  }
  return fragment;
}

let detailObserver;
let detailVideoObserver;

function observeDetailLoopVideos() {
  detailVideoObserver?.disconnect();
  const loopVideos = [...dialogContent.querySelectorAll('video[loop]')];
  if (!loopVideos.length) return;
  if (!('IntersectionObserver' in window)) return;
  detailVideoObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && dialog.open && !dialog.classList.contains('is-closing') && !reducedMotion.matches) {
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { root: dialog, rootMargin: '120px 0px', threshold: 0.02 });
  for (const v of loopVideos) detailVideoObserver.observe(v);
}

function waitForImages(blocks) {
  const images = blocks.flatMap(block => [...block.querySelectorAll('img')]);
  return Promise.allSettled(images.map(image => {
    image.loading = 'eager';
    return image.decode();
  }));
}

async function revealDetail() {
  const blocks = [...dialogContent.querySelectorAll('.detail-title, .detail-overview, .collection-index, .collection-work-header, .collection-work-summary, .detail-media, .detail-story-copy, .detail-group-caption, .collection-theater, .theater-grid, .collection-plates-grid')];
  const firstScreen = [];
  const later = [];
  for (const block of blocks) {
    block.classList.add('detail-reveal');
    (block.getBoundingClientRect().top < dialog.clientHeight ? firstScreen : later).push(block);
  }
  const shellReady = reducedMotion.matches ? Promise.resolve() : new Promise(resolve => setTimeout(resolve, standardDuration));
  await Promise.all([shellReady, document.fonts.ready]);
  if (!dialog.open || dialog.classList.contains('is-closing') || !blocks[0]?.isConnected) return;
  firstScreen.forEach(block => block.classList.add('is-visible'));
  detailObserver = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (dialog.open && !dialog.classList.contains('is-closing')) target.classList.add('is-visible');
    }
  }, { root: dialog });
  later.forEach(block => detailObserver.observe(block));
}

const dialogToolbar = dialog.querySelector('.dialog-toolbar');
function syncDialogToolbarHeight() {
  if (!dialog.open || !dialogToolbar) return;
  dialog.style.setProperty('--dialog-toolbar-height', dialogToolbar.offsetHeight + 'px');
}
if (dialogToolbar) new ResizeObserver(syncDialogToolbarHeight).observe(dialogToolbar);

function updateCollectionSticky() {
  const indexNav = dialogContent.querySelector('.collection-index');
  if (!indexNav || !dialogToolbar) {
    dialog.classList.remove('has-stuck-index');
    return;
  }
  const toolbarBottom = dialogToolbar.getBoundingClientRect().bottom;
  const stuck = indexNav.getBoundingClientRect().top <= toolbarBottom + 1.5;
  indexNav.classList.toggle('is-stuck', stuck);
  dialog.classList.toggle('has-stuck-index', stuck);

  if (indexNav.dataset.mode === 'scrollspy' && performance.now() >= collectionScrollLockUntil) {
    const sections = [...dialogContent.querySelectorAll('.detail-work[id^="collection-work-"]')];
    if (!sections.length) return;
    const marker = toolbarBottom + indexNav.offsetHeight + 48;
    const atBottom = dialog.scrollTop > 0 && dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 4;
    let activeIdx = atBottom ? sections.length - 1 : 0;
    if (!atBottom) {
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= marker) activeIdx = i;
      }
    }
    setActiveCollectionPill(indexNav, activeIdx, true);
  }
}

function openProject(project, button, byPointer = false) {
  lastProjectButton = button;
  openedByPointer = byPointer;
  closedByPointer = false;
  button?.classList.remove('pointer-return');
  dialog.classList.remove('is-closing', 'is-scrolled', 'has-stuck-index');
  document.querySelector('#toolbar-title').textContent = project.detailTitle || project.title;
  dialogContent.replaceChildren(projectDetail(project));
  dialog.prepend(texture);
  dialog.showModal();
  dialog.scrollTop = 0;
  syncDialogToolbarHeight();
  updateCollectionSticky();
  observeDetailLoopVideos();
  revealDetail();
}

function closeProject(byPointer = false) {
  if (dialog.classList.contains('is-closing')) return;
  closedByPointer = byPointer;
  dialog.classList.add('is-closing');
  detailObserver?.disconnect();
  detailVideoObserver?.disconnect();
  dialogContent.querySelectorAll('video').forEach(video => video.pause());
  if (reducedMotion.matches) dialog.close();
  else setTimeout(() => dialog.close(), standardDuration);
}
dialog.addEventListener('scroll', () => {
  if (!dialog.classList.contains('is-closing')) {
    dialog.classList.toggle('is-scrolled', dialog.scrollTop > 0);
    updateCollectionSticky();
  }
}, { passive: true });
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
document.querySelector('#close-dialog').addEventListener('click', event => closeProject(event.detail > 0));
let pressedBackdrop = false;
dialog.addEventListener('pointerdown', event => {
  pressedBackdrop = event.target === dialog;
});
dialog.addEventListener('click', event => {
  if (pressedBackdrop && event.target === dialog) closeProject(true);
  pressedBackdrop = false;
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  document.body.prepend(texture);
  // Hide the focus/hover-lift return state when opened or closed by pointer;
  // keep keyboard focus visible only for full keyboard open + Escape close.
  if ((openedByPointer || closedByPointer) && lastProjectButton) {
    const trigger = lastProjectButton;
    trigger.classList.add('pointer-return');
    trigger.addEventListener('blur', () => trigger.classList.remove('pointer-return'), { once: true });
  }
  lastProjectButton?.focus({ preventScroll: true });
});

const linkedId = new URLSearchParams(location.search).get('project');
const linkedProject = [...projects, ...archiveProjects.filter(project => project.lead || project.works), ...previousProjects].find(project => project.id === linkedId);
if (linkedProject) {
  const trigger = document.querySelector(`[data-id="${linkedProject.id}"]`);
  openProject(linkedProject, trigger && !trigger.closest('[inert]') ? trigger : archiveToggle);
}

function setupEntryNotice() {
  const notice = entryNotice;
  const close = notice.querySelector('.notice-close');
  close.addEventListener('click', () => {
    if (notice.classList.contains('is-dismissed')) return;
    const hadFocus = notice.contains(document.activeElement);
    notice.classList.add('is-dismissed');
    notice.inert = true;
    updateNavigation();
    if (hadFocus) document.querySelector('.hero-work-link').focus({ preventScroll: true });
    const finish = () => { notice.hidden = true; };
    if (reducedMotion.matches) finish();
    else setTimeout(finish, parseFloat(motionStyles.getPropertyValue('--motion-short')));
  });
}

function setupHeroContactJump() {
  const trigger = document.querySelector('.hero-contact-link');
  const section = document.querySelector('#contact');
  const email = section?.querySelector('.contact-links .email');
  if (!trigger || !section || !email) return;

  let settleTimer = 0;
  let maxTimer = 0;
  let clearTimer = 0;
  let waiting = false;

  const stopWaiting = () => {
    if (!waiting) return;
    waiting = false;
    window.removeEventListener('scroll', onScroll);
    clearTimeout(settleTimer);
    clearTimeout(maxTimer);
  };

  const runSweep = () => {
    stopWaiting();
    if (reducedMotion.matches) return;
    email.classList.remove('is-sweeping');
    void email.offsetWidth;
    email.classList.add('is-sweeping');
    clearTimeout(clearTimer);
    const duration = parseFloat(motionStyles.getPropertyValue('--motion-long')) || 500;
    clearTimer = setTimeout(() => email.classList.remove('is-sweeping'), duration + 60);
  };

  const onScroll = () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(runSweep, 120);
  };

  trigger.addEventListener('click', event => {
    event.preventDefault();
    stopWaiting();
    const startY = window.scrollY;
    section.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'end' });
    if (reducedMotion.matches) return;
    waiting = true;
    window.addEventListener('scroll', onScroll, { passive: true });
    // Trigger promptly if already at the bottom, otherwise after smooth scroll settles.
    settleTimer = setTimeout(() => {
      if (Math.abs(window.scrollY - startY) < 2) runSweep();
    }, 180);
    maxTimer = setTimeout(runSweep, 1400);
  });
}

function setupLangSwitch() {
  const toggle = document.querySelector('#lang-toggle');
  if (!toggle) return;

  let busy = false;
  let rejectTimer = 0;
  let bounceTimer = 0;

  // English edition is not yet live: slide to E, shake with red glass fill, then spring back to ZH.
  toggle.setAttribute('aria-checked', 'false');
  document.documentElement.dataset.lang = 'zh';

  toggle.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    clearTimeout(rejectTimer);
    clearTimeout(bounceTimer);

    toggle.setAttribute('aria-checked', 'true');
    const slideDelay = reducedMotion.matches ? 40 : 190;
    const holdDelay = reducedMotion.matches ? 260 : 420;

    rejectTimer = setTimeout(() => {
      toggle.classList.remove('is-rejected');
      void toggle.offsetWidth;
      toggle.classList.add('is-rejected');

      bounceTimer = setTimeout(() => {
        toggle.setAttribute('aria-checked', 'false');
        toggle.classList.remove('is-rejected');
        busy = false;
      }, holdDelay);
    }, slideDelay);
  });
}

function setupArchivePeek() {
  if (!archiveToggle) return;
  let armed = true;
  let peekTimer = 0;

  const triggerPeek = () => {
    if (reducedMotion.matches || archiveToggle.getAttribute('aria-expanded') === 'true') return;
    if (archiveToggle.matches(':hover, :focus-visible')) return;
    archiveToggle.classList.remove('is-scroll-peek');
    void archiveToggle.offsetWidth;
    archiveToggle.classList.add('is-scroll-peek');
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => archiveToggle.classList.remove('is-scroll-peek'), 720);
  };

  const check = () => {
    const rect = archiveToggle.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.75;
    if (rect.top > window.innerHeight * 0.88 || rect.bottom < 0) {
      armed = true;
      return;
    }
    if (armed && rect.top <= triggerY && rect.bottom > 0) {
      armed = false;
      triggerPeek();
    }
  };

  window.addEventListener('scroll', check, { passive: true });
  archiveToggle.addEventListener('click', () => {
    clearTimeout(peekTimer);
    archiveToggle.classList.remove('is-scroll-peek');
  });
}

function setupOverlayScrollbar(scroller, mountNode) {
  if (!scroller || !mountNode) return;
  const isWin = scroller === window;
  const track = document.createElement('div');
  track.className = 'overlay-scrollbar is-hidden';
  track.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'overlay-scrollbar-thumb';
  track.appendChild(thumb);
  mountNode.appendChild(track);

  let hideTimer = 0;
  let dragging = false;
  let dragStartY = 0;
  let dragStartScroll = 0;
  let maxScroll = 0;
  let maxThumbY = 0;

  const getMetrics = () => {
    if (isWin) {
      const el = document.documentElement;
      return { view: window.innerHeight, total: el.scrollHeight, pos: window.scrollY };
    }
    return { view: scroller.clientHeight, total: scroller.scrollHeight, pos: scroller.scrollTop };
  };

  const sync = (reveal = false) => {
    const { view, total, pos } = getMetrics();
    maxScroll = Math.max(0, total - view);
    if (maxScroll <= 2) {
      track.classList.add('is-hidden');
      return;
    }
    track.classList.remove('is-hidden');
    const trackH = track.clientHeight || Math.max(0, view - 16);
    const thumbH = Math.max(36, Math.min(trackH * 0.65, Math.round((view / total) * trackH)));
    maxThumbY = Math.max(0, trackH - thumbH);
    const thumbY = maxScroll > 0 ? (pos / maxScroll) * maxThumbY : 0;
    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translate3d(0, ${thumbY.toFixed(1)}px, 0)`;
    if (reveal) show();
  };

  const show = () => {
    track.classList.add('is-visible');
    clearTimeout(hideTimer);
    if (!dragging) {
      hideTimer = setTimeout(() => track.classList.remove('is-visible'), 900);
    }
  };

  scroller.addEventListener('scroll', () => sync(true), { passive: true });
  window.addEventListener('resize', () => sync(false), { passive: true });
  thumb.addEventListener('pointerenter', show);
  thumb.addEventListener('pointerleave', () => {
    if (!dragging) {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => track.classList.remove('is-visible'), 600);
    }
  });

  thumb.addEventListener('pointerdown', e => {
    if (e.button !== 0 || maxThumbY <= 0) return;
    e.preventDefault();
    dragging = true;
    dragStartY = e.clientY;
    dragStartScroll = getMetrics().pos;
    track.classList.add('is-dragging', 'is-visible');
    clearTimeout(hideTimer);
    thumb.setPointerCapture(e.pointerId);
  });

  thumb.addEventListener('pointermove', e => {
    if (!dragging || maxThumbY <= 0) return;
    const ratio = (e.clientY - dragStartY) / maxThumbY;
    const next = Math.max(0, Math.min(maxScroll, dragStartScroll + ratio * maxScroll));
    if (isWin) window.scrollTo({ top: next, behavior: 'instant' });
    else scroller.scrollTop = next;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    hideTimer = setTimeout(() => track.classList.remove('is-visible'), 900);
  };
  thumb.addEventListener('pointerup', endDrag);
  thumb.addEventListener('pointercancel', endDrag);

  if (!isWin) {
    new ResizeObserver(() => sync(false)).observe(scroller);
    const bodyEl = scroller.querySelector('#dialog-content');
    if (bodyEl) new ResizeObserver(() => sync(false)).observe(bodyEl);
  } else {
    new ResizeObserver(() => sync(false)).observe(document.body);
  }
  sync(false);
}

setupEntryNotice();
setupHeroContactJump();
setupLangSwitch();
setupArchivePeek();
setupOverlayScrollbar(window, document.body);
setupOverlayScrollbar(dialog, dialog);
mountTypeStudy(document.querySelector('#type-study'));
