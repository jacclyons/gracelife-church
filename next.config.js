/** @type {import("next").NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/pastors-pen",
        destination: "https://accordingtoorder.substack.com/",
        permanent: true,
      },
    ];
  },
  images: {
    // 75 is the default; 90 is for photos whose dark gradients show compression
    qualities: [75, 90],
  },
};

module.exports = nextConfig;
