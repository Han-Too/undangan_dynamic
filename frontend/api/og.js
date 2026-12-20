/**
 * Preview link (WhatsApp, Telegram, Facebook, ...) untuk halaman undangan.
 * Bot preview tidak menjalankan JavaScript, jadi meta tag harus dikirim dari server.
 * vercel.json mengarahkan HANYA bot preview ke sini; pengunjung biasa tetap mendapat index.html.
 * Judul = teks atas cover, deskripsi = nama di cover, gambar = foto cover.
 * Padanannya di Laravel: backend/app/Support/ShareMeta.php.
 */
const API = (process.env.VITE_API_URL || process.env.BACKEND_URL || '').replace(/\/$/, '');
const RESERVED = ['admin', 'login', 'api', 'storage', 'spa', 'up'];

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function loadMeta(slug) {
  if (!API || !slug || RESERVED.includes(slug)) return null;
  // Tanpa ?guest=..., supaya bot tidak tercatat sebagai tamu yang membuka undangan.
  const res = await fetch(`${API}/api/public/invitations/${encodeURIComponent(slug)}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const { invitation } = await res.json();
  const cover = invitation?.config?.content?.cover ?? {};
  const label = String(cover.label ?? '').trim();
  const names = String(cover.names ?? '').trim();
  const image = String(invitation?.config?.photos?.cover?.src ?? '').trim();

  return {
    title: label || names || invitation.title,
    description: label ? names || invitation.title : names ? invitation.title : '',
    image: !image ? null : /^https?:\/\//.test(image) ? image : API + image,
  };
}

export default async function handler(req, res) {
  const slug = String(req.query.slug ?? '').toLowerCase();
  const url = `https://${req.headers.host}${req.url?.startsWith('/api/og') ? `/${slug}` : req.url}`;

  let meta = null;
  try {
    meta = await loadMeta(slug);
  } catch {
    /* backend tidak terjangkau: kirim preview umum */
  }
  meta ??= { title: 'Undangan Digital', description: '', image: null };

  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:card" content="${meta.image ? 'summary_large_image' : 'summary'}" />`,
    meta.image ? `<meta property="og:image" content="${esc(meta.image)}" />` : '',
  ].filter(Boolean);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
  res.status(200).send(`<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <title>${esc(meta.title)}</title>
    ${tags.join('\n    ')}
  </head>
  <body><h1>${esc(meta.title)}</h1><p>${esc(meta.description)}</p></body>
</html>`);
}
