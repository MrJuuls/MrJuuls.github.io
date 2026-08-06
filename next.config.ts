import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* Statische export voor GitHub Pages. De site draait op de root van
     mrjuuls.github.io, dus geen basePath nodig: /Projects/... blijft werken. */
  output: 'export',
};

export default nextConfig;
