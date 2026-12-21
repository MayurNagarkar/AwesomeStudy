/**
 * App Router, you usually create routes with folders and 
 * page.js files—you don’t list each route in a router config.
 */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/old",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
