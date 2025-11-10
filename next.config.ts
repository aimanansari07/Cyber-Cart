/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // This one is for your local images
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // <-- ADD THIS BLOCK
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;