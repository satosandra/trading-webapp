import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  /* config options here */
  productionBrowserSourceMaps: false,
  webpack: (config, { dev }) => {
    if (dev) {
      config.devtool = false;
    }
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        port: "",
        pathname: "/billpadi/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
      protocol: "https",
      hostname: "test.ksbtech.com.ng",  
      port: "",
      pathname: "/**",
    },
      {
        protocol: "http",
        hostname: "**",
        port: "",
        pathname: "/**",
      },
      {
      protocol: "https",
      hostname: "dummyimage.com",
      port: "",
      pathname: "/**",
     },
       {
      protocol: "https",
      hostname: "**",  
      port: "",
      pathname: "/**",
    },
    ],
  },
};
export default nextConfig;