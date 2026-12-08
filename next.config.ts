import type { NextConfig } from "next";

const retiredAreaSlugs = [
  "bratenahl",
  "brecksville",
  "gates-mills",
  "glenwillow",
  "highland-heights",
  "highland-hills",
  "oakwood-village",
  "walton-hills",
  "woodmere",
  "cuyahoga-heights",
  "linndale",
  "north-randall",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...retiredAreaSlugs.map((slug) => ({
        source: `/sell-your-house-fast-as-is-${slug}`,
        destination: "/",
        permanent: true,
      })),
      {
        source: "/blog/selling-a-tenant-occupied-house-on-the-market",
        destination: "/blog/selling-a-house-with-or-without-tenants",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
