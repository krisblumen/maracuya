/** @type {import('next').NextConfig} */

// En producción (npm run build) aplica el prefijo del hosting.
// En desarrollo (npm run dev) queda vacío para que funcione en localhost.
const BASE = ''; // Dominio propio en raíz: www.maracuyacollective.com

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: BASE,
  assetPrefix: BASE,
  env: { NEXT_PUBLIC_BASE: BASE },
  images: { unoptimized: true },
};

module.exports = nextConfig;
