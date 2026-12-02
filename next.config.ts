import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/resources.html": ["./app/resources-content.html"],
    "/resources/when-your-crm-is-flagging-problems": ["./app/provider-guides/when-your-crm-is-flagging-problems.html"],
    "/resources/how-to-find-the-right-technology-provider": ["./app/provider-guides/how-to-find-the-right-technology-provider.html"],
    "/resources/your-team-has-ai-tools": ["./app/ai-adoption-article.html"],
    "/resources/finding-a-cybersecurity-provider": ["./app/provider-guides/finding-a-cybersecurity-provider.html"],
    "/resources/finding-an-seo-friendly-website-provider": ["./app/provider-guides/finding-an-seo-friendly-website-provider.html"],
    "/resources/finding-software-development-help": ["./app/provider-guides/finding-software-development-help.html"],
    "/resources/finding-reliable-it-support": ["./app/provider-guides/finding-reliable-it-support.html"],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ebwtcbfupujwmgmrnzwp.supabase.co",
        pathname: "/storage/v1/object/public/Assets/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
};

export default nextConfig;
