/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The key itself stays on the server. The browser only learns whether AI is switched on,
  // so menus show the AI chat once ANTHROPIC_API_KEY is set and the site is redeployed.
  env: { NEXT_PUBLIC_AI_READY: process.env.ANTHROPIC_API_KEY ? "1" : "", NEXT_PUBLIC_CAPTIONS_READY: process.env.SUPADATA_API_KEY ? "1" : "" },
};

export default nextConfig;
