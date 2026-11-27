

import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root
  },
  env: {
    AUTH0_NAMESPACE: process.env.AUTH0_NAMESPACE,
    AUTH0_ADMIN_EMAIL: process.env.AUTH0_ADMIN_EMAIL,
    BASE_URL: process.env.BASE_URL
  }
};

export default nextConfig;
