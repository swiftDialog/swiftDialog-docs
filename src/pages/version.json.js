// Build-time endpoint: /version.json reports the latest swiftDialog release.
//
// The GitHub API allows 60 unauthenticated requests an hour per IP, and Cloudflare's
// build machines share IPs, so the request sometimes gets a rate-limit reply instead
// of a release. Set GITHUB_TOKEN in the Cloudflare Pages build environment (a
// fine-grained token with no extra permissions is enough) to get the higher limit.
// If the request still fails, the build carries on with `version: null` rather than
// failing the whole docs deploy.

const LATEST_RELEASE = 'https://api.github.com/repos/swiftDialog/swiftDialog/releases/latest';

export const prerender = true; // This makes it build-time only

export async function GET() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'swiftdialog-docs-build',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let version = null;
  let released = null;
  try {
    const response = await fetch(LATEST_RELEASE, { headers });
    const data = await response.json();
    if (!response.ok || typeof data.tag_name !== 'string') {
      throw new Error(`HTTP ${response.status}: ${data.message ?? 'no tag_name in response'}`);
    }
    version = data.tag_name.replace(/^v/, '');
    released = data.published_at;
  } catch (err) {
    console.warn(`[version.json] Could not fetch the latest release, writing version: null. ${err.message}`);
  }

  return new Response(JSON.stringify({ version, released }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
