import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	async rewrites() {
	  return [
	    {
	      source: "/webinar",
	      destination:
	        "https://india-megatrends.emergent.host",
	    },
	    {
	      source: "/_next/static/:path*",
	      destination:
	        "https://india-megatrends.emergent.host/_next/static/:path*",
	    },
	  ];
	},
};

export default nextConfig;
