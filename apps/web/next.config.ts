import type { NextConfig } from "next";

const config: NextConfig = {
  ...(process.env.SIRAT_STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
  trailingSlash: true,
  async headers(){
    return ["/review/:path*", "/contribute/:path*"].map(source=>({source,headers:[
      {key:"Content-Security-Policy",value:"frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Referrer-Policy",value:"no-referrer"},
      {key:"X-Content-Type-Options",value:"nosniff"}
    ]}));
  },
  poweredByHeader: false,
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
