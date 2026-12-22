function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return value.replace(/[&<>"']/g, character => entities[character]);
}

export function renderProfile(html, profile) {
  if (!profile) return html;

  const name = typeof profile.name === 'string' && profile.name.trim();
  const email = typeof profile.email === 'string' && !/[\p{Cc}\p{Cs}]/u.test(profile.email)
    && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(profile.email)
    ? profile.email : '';
  const slots = new Map();
  const englishName = typeof profile.englishName === 'string' && profile.englishName.trim();
  if (englishName) {
    const siteTitle = `${escapeHtml(englishName)} / Editorial Archive`;
    slots.set('title', `<title>${siteTitle}</title>\n  <meta property="og:title" content="${siteTitle}">`);
    slots.set('wordmark', `<span class="wordmark-name"><span>${escapeHtml(englishName)} / </span></span>`);
    slots.set('footer', escapeHtml(englishName));
  }
  if (name) {
    slots.set('name', escapeHtml(name));
  }
  if (email) {
    const label = escapeHtml(email);
    const address = email.split('@').map(encodeURIComponent).join('@');
    slots.set('email', `<a class="email" href="mailto:${escapeHtml(address)}">${label}</a>`);
  }
  const resumeUrl = typeof profile.resumeUrl === 'string' ? profile.resumeUrl.trim() : '';
  if (resumeUrl && !/[\p{Cc}\p{Cs}]/u.test(resumeUrl) && /^(https?:\/\/[^\s"<>]+|\/?[a-zA-Z0-9._/-]+\.pdf(?:[?#][^\s"<>]*)?)$/.test(resumeUrl)) {
    slots.set('resume', `<a class="text-link capsule resume-link roll-trigger" href="${escapeHtml(resumeUrl)}" target="_blank" rel="noopener noreferrer">
            <span data-roll-label>查看简历</span>
            <picture>
              <source media="(min-width: 701px)" srcset="assets/resume-arrow-desktop.svg" width="16" height="16">
              <img src="assets/resume-arrow.svg" width="10" height="10" alt="">
            </picture>
          </a>`);
  }
  const marker = /<!-- local-profile:([a-z]+) -->([\s\S]*?)<!-- \/local-profile -->/g;
  return html.replace(marker, (_, key, fallback) => slots.get(key) ?? fallback);
}
