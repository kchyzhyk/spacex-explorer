import type {NextConfig} from 'next';
import path from 'path';

const nextConfig: NextConfig = {
    reactStrictMode: true,
    turbopack: {
        root: path.join(__dirname),
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**.spacex.com',
            },
        ],
    },
};

export default nextConfig;