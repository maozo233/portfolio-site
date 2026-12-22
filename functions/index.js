import { renderProfile } from '../scripts/profile.mjs';

export async function onRequestGet({ env, next }) {
  const response = await next();
  const mediaType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (response.status !== 200 || !response.body || !env.PORTFOLIO_PROFILE || mediaType !== 'text/html') {
    return response;
  }
  let profile;
  try {
    profile = JSON.parse(env.PORTFOLIO_PROFILE);
  } catch {
    return response;
  }
  const html = renderProfile(await response.text(), profile);
  const headers = new Headers(response.headers);
  for (const name of ['content-length', 'content-encoding', 'etag', 'last-modified']) headers.delete(name);
  headers.set('Cache-Control', 'no-cache');
  return new Response(html, { status: response.status, headers });
}
