/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Each page becomes folder/index.html, which GitHub Pages serves at /folder/ without clashing with Next's data folders.
  trailingSlash: true,
  // Disable server-side image optimization, required for static exports
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
