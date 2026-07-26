/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/blogs/:slug",
        permanent: true,
      },
      {
        source: "/blog/garment-exporter-seo-guide",
        destination: "/blogs/seo-garment-exporters-international-buyers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
