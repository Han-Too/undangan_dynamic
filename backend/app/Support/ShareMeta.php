<?php

namespace App\Support;

use App\Models\Invitation;

/**
 * Meta tag untuk preview link (WhatsApp, Telegram, Facebook, ...): judul = teks atas cover,
 * deskripsi = nama di cover, gambar = foto cover. Bot preview tidak menjalankan JavaScript,
 * jadi tag ini harus sudah ada di HTML dari server.
 *
 * Padanannya untuk frontend yang di-deploy terpisah di Vercel: frontend/api/og.js.
 */
class ShareMeta
{
    /** @return array{title: string, description: string, image: ?string}|null */
    public static function forPath(?string $path): ?array
    {
        $slug = strtolower(explode('/', trim((string) $path, '/'))[0]);
        if ($slug === '' || in_array($slug, Invitation::RESERVED_SLUGS, true)) {
            return null;
        }

        $invitation = Invitation::where('slug', $slug)->where('is_published', true)->first(['id', 'title', 'slug', 'config']);
        if (! $invitation) {
            return null;
        }

        $cover = $invitation->config->content->cover ?? null;
        $label = trim((string) ($cover->label ?? ''));
        $names = trim((string) ($cover->names ?? ''));
        $image = trim((string) ($invitation->config->photos->cover->src ?? ''));

        return [
            'title' => $label ?: ($names ?: $invitation->title),
            'description' => $label ? ($names ?: $invitation->title) : ($names ? $invitation->title : ''),
            'image' => $image === '' ? null : (str_starts_with($image, 'http') ? $image : url($image)),
        ];
    }

    /** Ganti <title> & meta description bawaan index.html, lalu sisipkan tag Open Graph. */
    public static function inject(string $html, array $meta): string
    {
        $e = fn (string $v) => htmlspecialchars($v, ENT_QUOTES | ENT_HTML5, 'UTF-8');

        $tags = [
            '<meta property="og:type" content="website" />',
            '<meta property="og:title" content="'.$e($meta['title']).'" />',
            '<meta property="og:description" content="'.$e($meta['description']).'" />',
            '<meta name="twitter:card" content="'.($meta['image'] ? 'summary_large_image' : 'summary').'" />',
        ];
        if ($meta['image']) {
            $tags[] = '<meta property="og:image" content="'.$e($meta['image']).'" />';
        }

        $html = preg_replace('#<title>.*?</title>#s', '<title>'.$e($meta['title']).'</title>', $html, 1);
        $html = preg_replace('#<meta name="description"[^>]*>#', '<meta name="description" content="'.$e($meta['description']).'" />', $html, 1);

        return str_replace('</head>', '    '.implode("\n    ", $tags)."\n  </head>", $html);
    }
}
