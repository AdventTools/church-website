import type { NextConfig } from 'next';

const strapiUrl = process.env.STRAPI_URL ?? 'http://127.0.0.1:1337';

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://adventistcluj.ro');

const nextConfig: NextConfig = {
  images: {
    // /uploads e same-origin prin rewrite → optimizatorul next/image îl preia local și servește AVIF/WebP.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }],
    // Next 16 blochează implicit optimizarea de pe IP-uri locale. Aici optimizatorul preia
    // /uploads prin rewrite de la Strapi pe 127.0.0.1 (hop de încredere, rețea privată).
    dangerouslyAllowLocalIP: true,
  },
  async redirects() {
    // O singură adresă pentru Google: www trimite la domeniul simplu.
    return [{ source: '/:path*', has: [{ type: 'host', value: `www.${siteUrl.host}` }], destination: `${siteUrl.origin}/:path*`, statusCode: 301 }];
  },
  async rewrites() {
    // Media Strapi servit same-origin: /uploads/* -> Strapi (dev; în prod poate face și nginx asta).
    return [{ source: '/uploads/:path*', destination: `${strapiUrl}/uploads/:path*` }];
  },
};

export default nextConfig;
