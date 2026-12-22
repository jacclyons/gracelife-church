/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    // 75 is the default; 90 is for photos whose dark gradients show compression
    qualities: [75, 90],
  },
};

module.exports = nextConfig;
