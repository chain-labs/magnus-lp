import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	async rewrites() {
	  return [
	    {
	      source: "/webinar",
	      destination:
	        "https://magnushathaway.exlyapp.com/a9896868-303c-4719-8c81-e653884bc90f",
	    },
	    {
	      source: "/_next/static/:path*",
	      destination:
	        "https://magnushathaway.exlyapp.com/_next/static/:path*",
	    },
	  ];
	},
};

export default nextConfig;
