import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: [require.resolve("@tailwindcss/turbopack")],
      },
    },
  },
};

export default nextConfig;
