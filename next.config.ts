// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;


// const withPWA = require('next-pwa')({
//   dest: 'public',
//   register: true,
//   skipWaiting: true
// })

// module.exports = withPWA({
//   reactStrictMode: true,
// })*


import withPWA from 'next-pwa'
// import type { NextConfig } from 'next'

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains:[process.env.NEXT_PUBLIC_BACKEND_DOMAIN ],
      remotePatterns: [
      {
        protocol: 'https',
        hostname:  '**',
        // port: '',
        // pathname: '',
        // search: '',
      },
    ],
  },
  eslint: {
  ignoreDuringBuilds: true,
},
  // زيد إعداداتك هنا
}

export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
})(nextConfig)


// node --loader ts-node/esm next.config.ts