
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'cdn.fcglcdn.com', // Keeps your external images working
//         port: '',
//         pathname: '/**',
//       },
//       {
//         protocol: 'https',
//         hostname: 'fvpfmekbpasqmzcbdkam.supabase.co', // Your specific project ID from the error
//         port: '',
//         pathname: '/storage/v1/object/public/**', // Accesses your public storage files
//       },
//     ],
//   },
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fvpfmekbpasqmzcbdkam.supabase.co', // Exact ID from your error
        port: '',
        pathname: '/storage/v1/object/public/**', // Standard Supabase path
      },
    ],
  },
};

export default nextConfig;
