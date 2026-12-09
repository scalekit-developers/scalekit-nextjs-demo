/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Load the Scalekit SDK with Node's require at runtime instead of bundling it:
    // Next 14's webpack can't bundle the SDK's ESM `jose` dependency.
    serverComponentsExternalPackages: ['@scalekit-sdk/node'],
  },
};

export default nextConfig;
