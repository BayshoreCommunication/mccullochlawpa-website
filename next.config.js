/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "bayshore.nyc3.digitaloceanspaces.com" },
      { protocol: "https", hostname: "backend-mccullochlawpa.vercel.app" },
      { protocol: "https", hostname: "dashboard-sabbir-nasir.vercel.app" },
      { protocol: "https", hostname: "backend-sabbir-nasir.vercel.app" },
      { protocol: "https", hostname: "www.mcfloridalaw.com" },
    ],
  },

  skipTrailingSlashRedirect: true,

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/Sabbir-Nasir-Transformation-Framework.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          {
            key: "Content-Disposition",
            value:
              'attachment; filename="Sabbir-Nasir-Transformation-Framework.pdf"',
          },
        ],
      },
    ];
  },

 // ✅ ADD REDIRECTS HERE
async redirects() {
  return [
    {
      source: "/schedule-a-consultation",
      destination: "/contact",
      permanent: true,
    },
    {
      source: "/auto-accidents",
      destination: "/practice/auto-accident",
      permanent: true,
    },
    {
      source: "/criminal-traffic-offenses",
      destination: "/practice#criminal-defense",
      permanent: true,
    },
    {
      source: "/weapons-firearms-charges",
      destination: "/practice/weapons-firearms-charges",
      permanent: true,
    },
    {
      source: "/attorney-profile/drew-mcculloch-esq",
      destination: "/about",
      permanent: true,
    },
    {
      source: "/misdemeanors",
      destination: "/practice/misdemeanors",
      permanent: true,
    },
    {
      source: "/client-testimonials",
      destination: "/testimonials",
      permanent: true,
    },
    {
      source: "/burglary-trespass",
      destination: "/practice/burglary-trespass",
      permanent: true,
    },
    {
      source: "/products-liability",
      destination: "/practice/products-liability",
      permanent: true,
    },
    {
      source: "/dog-bites",
      destination: "/practice/dog-bites",
      permanent: true,
    },
  ];
}

};

module.exports = nextConfig;
